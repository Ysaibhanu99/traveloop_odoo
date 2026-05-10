import os, sys  # noqa: E401
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from datetime import datetime
from extensions import db


class Expense(db.Model):
    """An expense entry for a trip."""
    __tablename__ = 'expenses'

    id = db.Column(db.Integer, primary_key=True)
    trip_id = db.Column(db.Integer, db.ForeignKey('trips.id'), nullable=False, index=True)
    name = db.Column(db.String(200), nullable=False)
    category = db.Column(db.String(50), default='Other')
    # Categories: Transport, Accommodation, Food, Activities, Shopping, Emergency, Other
    amount = db.Column(db.Float, nullable=False, default=0)
    date = db.Column(db.Date, nullable=True)
    payment_method = db.Column(db.String(50), default='Cash')  # Cash, Card, UPI, Other
    notes = db.Column(db.Text, nullable=True)
    receipt_url = db.Column(db.String(500), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'trip_id': self.trip_id,
            'name': self.name,
            'category': self.category,
            'amount': self.amount,
            'date': self.date.isoformat() if self.date else None,
            'payment_method': self.payment_method,
            'notes': self.notes,
            'receipt_url': self.receipt_url,
            'created_at': self.created_at.isoformat()
        }
