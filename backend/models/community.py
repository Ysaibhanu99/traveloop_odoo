import os, sys  # noqa: E401
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from datetime import datetime
from extensions import db


class Post(db.Model):
    """A community post (travel story, tip, review)."""
    __tablename__ = 'posts'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    title = db.Column(db.String(300), nullable=False)
    description = db.Column(db.Text, nullable=False)
    location = db.Column(db.String(200), nullable=True)
    activity_type = db.Column(db.String(50), nullable=True)
    budget_range = db.Column(db.String(50), nullable=True)
    travel_date = db.Column(db.Date, nullable=True)
    rating = db.Column(db.Float, nullable=True)
    tags = db.Column(db.Text, nullable=True)  # Comma-separated tags
    images = db.Column(db.Text, nullable=True)  # Comma-separated image URLs
    is_published = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    comments = db.relationship('Comment', backref='post', lazy='dynamic', cascade='all, delete-orphan')
    likes = db.relationship('Like', backref='post', lazy='dynamic', cascade='all, delete-orphan')

    @property
    def like_count(self):
        return self.likes.count()

    @property
    def comment_count(self):
        return self.comments.count()

    def to_dict(self, include_author=True):
        data = {
            'id': self.id,
            'user_id': self.user_id,
            'title': self.title,
            'description': self.description,
            'location': self.location,
            'activity_type': self.activity_type,
            'budget_range': self.budget_range,
            'travel_date': self.travel_date.isoformat() if self.travel_date else None,
            'rating': self.rating,
            'tags': self.tags.split(',') if self.tags else [],
            'images': self.images.split(',') if self.images else [],
            'like_count': self.like_count,
            'comment_count': self.comment_count,
            'created_at': self.created_at.isoformat()
        }
        if include_author:
            data['author'] = {
                'id': self.author.id,
                'full_name': self.author.full_name,
                'avatar': self.author.avatar
            }
        return data


class Comment(db.Model):
    """A comment on a community post."""
    __tablename__ = 'comments'

    id = db.Column(db.Integer, primary_key=True)
    post_id = db.Column(db.Integer, db.ForeignKey('posts.id'), nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    content = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'post_id': self.post_id,
            'content': self.content,
            'author': {
                'id': self.author.id,
                'full_name': self.author.full_name,
                'avatar': self.author.avatar
            },
            'created_at': self.created_at.isoformat()
        }


class Like(db.Model):
    """A like on a community post."""
    __tablename__ = 'likes'

    id = db.Column(db.Integer, primary_key=True)
    post_id = db.Column(db.Integer, db.ForeignKey('posts.id'), nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    __table_args__ = (
        db.UniqueConstraint('post_id', 'user_id', name='unique_like'),
    )
