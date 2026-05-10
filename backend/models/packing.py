import os, sys  # noqa: E401
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from datetime import datetime
from extensions import db


class PackingItem(db.Model):
    """A packing checklist item for a trip."""
    __tablename__ = 'packing_items'

    id = db.Column(db.Integer, primary_key=True)
    trip_id = db.Column(db.Integer, db.ForeignKey('trips.id'), nullable=False, index=True)
    name = db.Column(db.String(200), nullable=False)
    category = db.Column(db.String(50), default='Essentials')
    quantity = db.Column(db.Integer, default=1)
    is_packed = db.Column(db.Boolean, default=False)
    is_mandatory = db.Column(db.Boolean, default=False)
    notes = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'trip_id': self.trip_id,
            'name': self.name,
            'category': self.category,
            'quantity': self.quantity,
            'is_packed': self.is_packed,
            'is_mandatory': self.is_mandatory,
            'notes': self.notes,
            'created_at': self.created_at.isoformat()
        }
