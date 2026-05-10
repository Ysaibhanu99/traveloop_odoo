from flask import Blueprint, jsonify

destinations_bp = Blueprint('destinations', __name__, url_prefix='/api/destinations')

# Static destination catalog (mirrors data.js on the frontend)
DESTINATIONS = [
    {
        'id': 'jaipur', 'name': 'Jaipur', 'country': 'India',
        'region': 'North India', 'popularity': 95, 'cost_index': 2,
        'description': 'The Pink City, known for its magnificent palaces, forts, and vibrant heritage.'
    },
    {
        'id': 'munnar', 'name': 'Munnar', 'country': 'India',
        'region': 'South India', 'popularity': 92, 'cost_index': 1,
        'description': 'Breathtaking hill station in Kerala famous for its sprawling tea plantations.'
    },
    {
        'id': 'goa', 'name': 'Goa', 'country': 'India',
        'region': 'West India', 'popularity': 97, 'cost_index': 3,
        'description': 'Sun-kissed beaches, vibrant nightlife, and Portuguese-era architecture.'
    },
    {
        'id': 'varanasi', 'name': 'Varanasi', 'country': 'India',
        'region': 'North India', 'popularity': 88, 'cost_index': 1,
        'description': 'One of the oldest cities in the world, spiritual capital of India.'
    },
    {
        'id': 'manali', 'name': 'Manali', 'country': 'India',
        'region': 'North India', 'popularity': 90, 'cost_index': 2,
        'description': 'A high-altitude Himalayan resort town known for adventure sports.'
    },
]


@destinations_bp.route('', methods=['GET'])
def get_destinations():
    """Return all available destinations."""
    return jsonify({'destinations': DESTINATIONS}), 200


@destinations_bp.route('/<string:dest_id>', methods=['GET'])
def get_destination(dest_id):
    """Return a single destination by ID."""
    dest = next((d for d in DESTINATIONS if d['id'] == dest_id), None)
    if not dest:
        return jsonify({'error': 'Destination not found.'}), 404
    return jsonify({'destination': dest}), 200
