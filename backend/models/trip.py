import os, sys  # noqa: E401
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from datetime import datetime
from extensions import db


class Trip(db.Model):
    """A user's trip plan."""
    __tablename__ = 'trips'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    name = db.Column(db.String(200), nullable=False)
    start_date = db.Column(db.Date, nullable=False)
    end_date = db.Column(db.Date, nullable=False)
    budget = db.Column(db.Float, default=0)
    travelers = db.Column(db.Integer, default=1)
    starting_point = db.Column(db.String(200), nullable=True)
    mode_of_travel = db.Column(db.String(50), default='Train')
    status = db.Column(db.String(20), default='upcoming')  # upcoming, ongoing, completed
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    stops = db.relationship('TripStop', backref='trip', lazy='dynamic', cascade='all, delete-orphan',
                            order_by='TripStop.order')
    itinerary_items = db.relationship('ItineraryItem', backref='trip', lazy='dynamic',
                                     cascade='all, delete-orphan', order_by='ItineraryItem.day, ItineraryItem.time')
    packing_items = db.relationship('PackingItem', backref='trip', lazy='dynamic', cascade='all, delete-orphan')
    expenses = db.relationship('Expense', backref='trip', lazy='dynamic', cascade='all, delete-orphan')

    @property
    def duration(self):
        return (self.end_date - self.start_date).days + 1

    @property
    def total_spent(self):
        return sum(e.amount for e in self.expenses)

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'name': self.name,
            'start_date': self.start_date.isoformat(),
            'end_date': self.end_date.isoformat(),
            'duration': self.duration,
            'budget': self.budget,
            'travelers': self.travelers,
            'starting_point': self.starting_point,
            'mode_of_travel': self.mode_of_travel,
            'status': self.status,
            'total_spent': self.total_spent,
            'stops': [s.to_dict() for s in self.stops],
            'created_at': self.created_at.isoformat()
        }


class TripStop(db.Model):
    """A destination stop within a trip."""
    __tablename__ = 'trip_stops'

    id = db.Column(db.Integer, primary_key=True)
    trip_id = db.Column(db.Integer, db.ForeignKey('trips.id'), nullable=False, index=True)
    destination_id = db.Column(db.String(50), nullable=False)
    destination_name = db.Column(db.String(200), nullable=False)
    days = db.Column(db.Integer, default=1)
    order = db.Column(db.Integer, default=0)

    def to_dict(self):
        return {
            'id': self.id,
            'destination_id': self.destination_id,
            'destination_name': self.destination_name,
            'days': self.days,
            'order': self.order
        }


class ItineraryItem(db.Model):
    """A single itinerary entry (activity) for a trip."""
    __tablename__ = 'itinerary_items'

    id = db.Column(db.Integer, primary_key=True)
    trip_id = db.Column(db.Integer, db.ForeignKey('trips.id'), nullable=False, index=True)
    day = db.Column(db.Integer, nullable=False)
    time = db.Column(db.String(20), nullable=False)  # e.g. "09:00 AM"
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=True)
    activity_type = db.Column(db.String(30), default='activity')  # travel, stay, food, activity
    expense_amount = db.Column(db.Float, default=0)

    def to_dict(self):
        return {
            'id': self.id,
            'day': self.day,
            'time': self.time,
            'title': self.title,
            'description': self.description,
            'activity_type': self.activity_type,
            'expense_amount': self.expense_amount
        }
