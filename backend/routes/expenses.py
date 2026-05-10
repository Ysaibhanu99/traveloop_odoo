import os, sys  # noqa: E401
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime
from extensions import db
from models.expense import Expense
from models.trip import Trip

expenses_bp = Blueprint('expenses', __name__, url_prefix='/api/trips/<int:trip_id>/expenses')


@expenses_bp.route('', methods=['GET'])
@jwt_required()
def get_expenses(trip_id):
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    expenses = Expense.query.filter_by(trip_id=trip_id).order_by(Expense.date.desc()).all()

    by_category = {}
    for e in expenses:
        by_category.setdefault(e.category, 0)
        by_category[e.category] += e.amount

    return jsonify({
        'expenses': [e.to_dict() for e in expenses],
        'total_spent': sum(e.amount for e in expenses),
        'budget': trip.budget,
        'remaining': trip.budget - sum(e.amount for e in expenses),
        'by_category': by_category
    }), 200


@expenses_bp.route('', methods=['POST'])
@jwt_required()
def add_expense(trip_id):
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    data = request.get_json()
    expense = Expense(
        trip_id=trip_id,
        name=data.get('name', ''),
        category=data.get('category', 'Other'),
        amount=data.get('amount', 0),
        date=datetime.strptime(data['date'], '%Y-%m-%d').date() if data.get('date') else None,
        payment_method=data.get('payment_method', 'Cash'),
        notes=data.get('notes'),
        receipt_url=data.get('receipt_url')
    )
    db.session.add(expense)
    db.session.commit()
    return jsonify({'message': 'Expense added.', 'expense': expense.to_dict()}), 201


@expenses_bp.route('/<int:expense_id>', methods=['PUT'])
@jwt_required()
def update_expense(trip_id, expense_id):
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    expense = Expense.query.filter_by(id=expense_id, trip_id=trip_id).first()
    if not expense:
        return jsonify({'error': 'Expense not found.'}), 404

    data = request.get_json()
    for key in ['name', 'category', 'amount', 'payment_method', 'notes', 'receipt_url']:
        if key in data:
            setattr(expense, key, data[key])
    if 'date' in data and data['date']:
        expense.date = datetime.strptime(data['date'], '%Y-%m-%d').date()

    db.session.commit()
    return jsonify({'message': 'Expense updated.', 'expense': expense.to_dict()}), 200


@expenses_bp.route('/<int:expense_id>', methods=['DELETE'])
@jwt_required()
def delete_expense(trip_id, expense_id):
    user_id = int(get_jwt_identity())
    trip = Trip.query.filter_by(id=trip_id, user_id=user_id).first()
    if not trip:
        return jsonify({'error': 'Trip not found.'}), 404

    expense = Expense.query.filter_by(id=expense_id, trip_id=trip_id).first()
    if not expense:
        return jsonify({'error': 'Expense not found.'}), 404

    db.session.delete(expense)
    db.session.commit()
    return jsonify({'message': 'Expense deleted.'}), 200
