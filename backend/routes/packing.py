import os, sys  # noqa: E401
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models.packing import PackingItem
from models.trip import Trip

packing_bp = Blueprint('packing', __name__, url_prefix='/api/trips/<int:trip_id>/packing')

# Default mandatory items that are auto-added to every new checklist
MANDATORY_ITEMS = [
    {'name': 'Phone', 'category': 'Essentials'},
    {'name': 'Charger', 'category': 'Electronics'},
    {'name': 'Wallet', 'category': 'Essentials'},
    {'name': 'ID Card / Passport', 'category': 'Documents'},
    {'name': 'Tickets', 'category': 'Documents'},
    {'name': 'Power Bank', 'category': 'Electronics'},
    {'name': 'Medicines', 'category': 'Medicines'},
    {'name': 'Toothbrush', 'category': 'Toiletries'},
    {'name': 'Toothpaste', 'category': 'Toiletries'},
    {'name': 'Towel', 'category': 'Essentials'},
    {'name': 'Daily Clothes', 'category': 'Clothes'},
    {'name': 'Innerwear', 'category': 'Clothes'},
]


@packing_bp.route('', methods=['GET'])
@jwt_required()
def get_packing_list(trip_id):
    """Get packing items for a trip. Auto-seeds mandatory items if list is empty."""
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    items = PackingItem.query.filter_by(trip_id=trip_id).all()

    # Auto-seed mandatory items on first access
    if not items:
        for m in MANDATORY_ITEMS:
            item = PackingItem(
                trip_id=trip_id, name=m['name'], category=m['category'],
                is_mandatory=True, quantity=1
            )
            db.session.add(item)
        db.session.commit()
        items = PackingItem.query.filter_by(trip_id=trip_id).all()

    total = len(items)
    packed = sum(1 for i in items if i.is_packed)

    return jsonify({
        'items': [i.to_dict() for i in items],
        'total': total,
        'packed': packed,
        'progress': round((packed / total) * 100, 1) if total else 0
    }), 200


@packing_bp.route('', methods=['POST'])
@jwt_required()
def add_packing_item(trip_id):
    """Add a custom packing item."""
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    data = request.get_json()
    item = PackingItem(
        trip_id=trip_id,
        name=data.get('name', ''),
        category=data.get('category', 'Essentials'),
        quantity=data.get('quantity', 1),
        notes=data.get('notes'),
        is_mandatory=False
    )
    db.session.add(item)
    db.session.commit()
    return jsonify({'message': 'Item added.', 'item': item.to_dict()}), 201


@packing_bp.route('/<int:item_id>', methods=['PUT'])
@jwt_required()
def update_packing_item(trip_id, item_id):
    """Update a packing item (toggle packed, change quantity, edit notes, etc.)."""
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    item = PackingItem.query.filter_by(id=item_id, trip_id=trip_id).first()
    if not item:
        return jsonify({'error': 'Item not found.'}), 404

    data = request.get_json()
    if 'name' in data:
        item.name = data['name']
    if 'category' in data:
        item.category = data['category']
    if 'quantity' in data:
        item.quantity = data['quantity']
    if 'is_packed' in data:
        item.is_packed = data['is_packed']
    if 'notes' in data:
        item.notes = data['notes']

    db.session.commit()
    return jsonify({'message': 'Item updated.', 'item': item.to_dict()}), 200


@packing_bp.route('/<int:item_id>', methods=['DELETE'])
@jwt_required()
def delete_packing_item(trip_id, item_id):
    """Delete a packing item."""
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    item = PackingItem.query.filter_by(id=item_id, trip_id=trip_id).first()
    if not item:
        return jsonify({'error': 'Item not found.'}), 404

    db.session.delete(item)
    db.session.commit()
    return jsonify({'message': 'Item deleted.'}), 200


@packing_bp.route('/duplicate/<int:source_trip_id>', methods=['POST'])
@jwt_required()
def duplicate_checklist(trip_id, source_trip_id):
    """Duplicate packing items from another trip into this one."""
    user_id = int(get_jwt_identity())
    target_trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    source_trip = Trip.query.filter_by(id=source_trip_id, user_id=user_id).first()
    if not target_trip or not source_trip:
        return jsonify({'error': 'Trip not found.'}), 404

    source_items = PackingItem.query.filter_by(trip_id=source_trip_id).all()
    for si in source_items:
        new_item = PackingItem(
            trip_id=trip_id, name=si.name, category=si.category,
            quantity=si.quantity, is_mandatory=si.is_mandatory,
            notes=si.notes, is_packed=False
        )
        db.session.add(new_item)

    db.session.commit()
    return jsonify({'message': f'Duplicated {len(source_items)} items.'}), 201
