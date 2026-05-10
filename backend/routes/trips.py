import os, sys  # noqa: E401
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime
from extensions import db
from models.trip import Trip, TripStop, ItineraryItem

trips_bp = Blueprint('trips', __name__, url_prefix='/api/trips')

# Static destinations data (India focused)
DESTINATIONS = [
    {"id": "jaipur", "name": "Jaipur", "country": "India", "region": "Rajasthan", "popularity": "9.2", "description": "The Pink City, famous for its stunning forts, palaces, and vibrant bazaars. A jewel of Rajasthan heritage."},
    {"id": "goa", "name": "Goa", "country": "India", "region": "West Coast", "popularity": "9.5", "description": "India's beach paradise with golden sands, vibrant nightlife, and Portuguese-era architecture."},
    {"id": "manali", "name": "Manali", "country": "India", "region": "Himachal Pradesh", "popularity": "8.8", "description": "A gateway to the Himalayas with snow-capped peaks, trekking trails, and river adventures."},
    {"id": "varanasi", "name": "Varanasi", "country": "India", "region": "Uttar Pradesh", "popularity": "8.5", "description": "One of the oldest cities in the world. Spiritual ghats, evening aarti, and ancient traditions."},
    {"id": "munnar", "name": "Munnar", "country": "India", "region": "Kerala", "popularity": "8.7", "description": "Emerald tea plantations, misty mountains, and serene backwaters define this Kerala gem."},
    {"id": "rishikesh", "name": "Rishikesh", "country": "India", "region": "Uttarakhand", "popularity": "8.9", "description": "Yoga capital of the world with thrilling white-water rafting and spiritual ashrams."},
    {"id": "ladakh", "name": "Leh-Ladakh", "country": "India", "region": "J&K", "popularity": "9.1", "description": "Breathtaking moonscapes, high-altitude passes, and crystal-clear Pangong Lake."},
    {"id": "mumbai", "name": "Mumbai", "country": "India", "region": "Maharashtra", "popularity": "9.0", "description": "The city of dreams — Bollywood, street food, Marine Drive, and endless energy."},
]


@trips_bp.route('/../../destinations', methods=['GET'])
def _destinations_redirect():
    pass


# Separate blueprint for /api/destinations
from flask import Blueprint as _BP
destinations_bp = _BP('destinations', __name__, url_prefix='/api/destinations')


@destinations_bp.route('', methods=['GET'])
def get_destinations():
    """Return curated destinations list."""
    return jsonify({'destinations': DESTINATIONS}), 200



@trips_bp.route('', methods=['GET'])
@jwt_required()
def get_trips():
    """Get all trips for the current user, optionally filtered by status."""
    user_id = int(get_jwt_identity())
    status = request.args.get('status')  # upcoming, ongoing, completed

    query = Trip.query.filter_by(user_id=user_id)
    if status:
        query = query.filter_by(status=status)

    trips = query.order_by(Trip.start_date.desc()).all()
    return jsonify({'trips': [t.to_dict() for t in trips]}), 200


@trips_bp.route('', methods=['POST'])
@jwt_required()
def create_trip():
    """Create a new trip."""
    user_id = int(get_jwt_identity())
    data = request.get_json()

    if not data or not data.get('name') or not data.get('start_date') or not data.get('end_date'):
        return jsonify({'error': 'Name, start_date, and end_date are required.'}), 400

    trip = Trip(
        user_id=user_id,
        name=data['name'],
        start_date=datetime.strptime(data['start_date'], '%Y-%m-%d').date(),
        end_date=datetime.strptime(data['end_date'], '%Y-%m-%d').date(),
        budget=data.get('budget', 0),
        travelers=data.get('travelers', 1),
        starting_point=data.get('starting_point'),
        mode_of_travel=data.get('mode_of_travel', 'Train'),
        status=data.get('status', 'upcoming')
    )
    db.session.add(trip)
    db.session.flush()  # Get trip.id before committing

    # Add stops
    for i, stop in enumerate(data.get('stops', [])):
        ts = TripStop(
            trip_id=trip.id,
            destination_id=stop.get('destination_id', ''),
            destination_name=stop.get('destination_name', ''),
            days=stop.get('days', 1),
            order=i
        )
        db.session.add(ts)

    db.session.commit()
    return jsonify({'message': 'Trip created.', 'trip': trip.to_dict()}), 201


@trips_bp.route('/<int:trip_id>', methods=['GET'])
@jwt_required()
def get_trip(trip_id):
    """Get a single trip with full details."""
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    trip_data = trip.to_dict()
    trip_data['itinerary'] = [item.to_dict() for item in trip.itinerary_items]
    return jsonify({'trip': trip_data}), 200


@trips_bp.route('/<int:trip_id>', methods=['PUT'])
@jwt_required()
def update_trip(trip_id):
    """Update a trip."""
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    data = request.get_json()
    if data.get('name'):
        trip.name = data['name']
    if data.get('start_date'):
        trip.start_date = datetime.strptime(data['start_date'], '%Y-%m-%d').date()
    if data.get('end_date'):
        trip.end_date = datetime.strptime(data['end_date'], '%Y-%m-%d').date()
    if data.get('budget') is not None:
        trip.budget = data['budget']
    if data.get('travelers') is not None:
        trip.travelers = data['travelers']
    if data.get('status'):
        trip.status = data['status']

    db.session.commit()
    return jsonify({'message': 'Trip updated.', 'trip': trip.to_dict()}), 200


@trips_bp.route('/<int:trip_id>', methods=['DELETE'])
@jwt_required()
def delete_trip(trip_id):
    """Delete a trip and all related data."""
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    db.session.delete(trip)
    db.session.commit()
    return jsonify({'message': 'Trip deleted.'}), 200


# --- Itinerary sub-routes ---

@trips_bp.route('/<int:trip_id>/itinerary', methods=['GET'])
@jwt_required()
def get_itinerary(trip_id):
    """Get all itinerary items for a trip."""
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    items = ItineraryItem.query.filter_by(trip_id=trip_id).order_by(
        ItineraryItem.day, ItineraryItem.time
    ).all()
    return jsonify({'itinerary': [item.to_dict() for item in items]}), 200


@trips_bp.route('/<int:trip_id>/itinerary', methods=['POST'])
@jwt_required()
def add_itinerary_item(trip_id):
    """Add an itinerary item to a trip."""
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    data = request.get_json()
    item = ItineraryItem(
        trip_id=trip_id,
        day=data.get('day', 1),
        time=data.get('time', '09:00 AM'),
        title=data.get('title', ''),
        description=data.get('description'),
        activity_type=data.get('activity_type', 'activity'),
        expense_amount=data.get('expense_amount', 0)
    )
    db.session.add(item)
    db.session.commit()
    return jsonify({'message': 'Item added.', 'item': item.to_dict()}), 201


@trips_bp.route('/<int:trip_id>/itinerary/<int:item_id>', methods=['DELETE'])
@jwt_required()
def delete_itinerary_item(trip_id, item_id):
    """Delete an itinerary item."""
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    item = ItineraryItem.query.filter_by(id=item_id, trip_id=trip_id).first()
    if not item:
        return jsonify({'error': 'Item not found.'}), 404

    db.session.delete(item)
    db.session.commit()
    return jsonify({'message': 'Item deleted.'}), 200
