import os, sys  # noqa: E401
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from functools import wraps
from extensions import db
from models.user import User
from models.trip import Trip, TripStop, ItineraryItem
from models.community import Post
from models.expense import Expense

admin_bp = Blueprint('admin', __name__, url_prefix='/api/admin')


def admin_required(fn):
    """Decorator that ensures the current user has ADMIN role."""
    @wraps(fn)
    @jwt_required()
    def wrapper(*args, **kwargs):
        user = User.query.get(int(get_jwt_identity()))
        if not user or user.role != 'ADMIN':
            return jsonify({'error': 'Admin access required.'}), 403
        return fn(*args, **kwargs)
    return wrapper


@admin_bp.route('/users', methods=['GET'])
@admin_required
def get_all_users():
    """List all registered users."""
    users = User.query.order_by(User.created_at.desc()).all()
    return jsonify({'users': [u.to_dict() for u in users]}), 200


@admin_bp.route('/users/<int:user_id>/suspend', methods=['PUT'])
@admin_required
def toggle_suspend_user(user_id):
    """Activate or suspend a user account."""
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found.'}), 404
    user.is_active = not user.is_active
    db.session.commit()
    status = 'activated' if user.is_active else 'suspended'
    return jsonify({'message': f'User {status}.', 'user': user.to_dict()}), 200


@admin_bp.route('/analytics', methods=['GET'])
@admin_required
def get_analytics():
    """Return platform-wide analytics data for charts."""
    from datetime import datetime, timedelta

    total_users = User.query.count()
    active_users = User.query.filter_by(is_active=True).count()
    total_trips = Trip.query.count()
    total_posts = Post.query.count()

    # Trips by status
    upcoming = Trip.query.filter_by(status='upcoming').count()
    ongoing = Trip.query.filter_by(status='ongoing').count()
    completed = Trip.query.filter_by(status='completed').count()

    # Revenue by expense category
    expenses = db.session.query(
        Expense.category, db.func.sum(Expense.amount)
    ).group_by(Expense.category).all()
    revenue_by_category = {cat: float(total) for cat, total in expenses}

    # Monthly user signups (last 6 months)
    monthly = []
    now = datetime.utcnow()
    for i in range(5, -1, -1):
        start = (now.replace(day=1) - timedelta(days=30 * i)).replace(day=1)
        if i > 0:
            end = (now.replace(day=1) - timedelta(days=30 * (i - 1))).replace(day=1)
        else:
            end = now
        count = User.query.filter(User.created_at >= start, User.created_at < end).count()
        monthly.append({'month': start.strftime('%b'), 'count': count})

    return jsonify({
        'total_users': total_users,
        'active_users': active_users,
        'total_trips': total_trips,
        'total_posts': total_posts,
        'trips_by_status': {
            'upcoming': upcoming,
            'ongoing': ongoing,
            'completed': completed
        },
        'revenue_by_category': revenue_by_category,
        'monthly_signups': monthly
    }), 200


@admin_bp.route('/popular-cities', methods=['GET'])
@admin_required
def popular_cities():
    """Return the most visited cities based on trip stops."""
    results = db.session.query(
        TripStop.destination_name, db.func.count(TripStop.id).label('visit_count')
    ).group_by(TripStop.destination_name).order_by(
        db.func.count(TripStop.id).desc()
    ).limit(10).all()

    cities = [{'name': name, 'visits': count} for name, count in results]
    return jsonify({'cities': cities}), 200


@admin_bp.route('/popular-activities', methods=['GET'])
@admin_required
def popular_activities():
    """Return the most common activity types from itineraries."""
    results = db.session.query(
        ItineraryItem.activity_type, db.func.count(ItineraryItem.id).label('count')
    ).group_by(ItineraryItem.activity_type).order_by(
        db.func.count(ItineraryItem.id).desc()
    ).all()

    activities = [{'type': atype, 'count': count} for atype, count in results]
    return jsonify({'activities': activities}), 200
