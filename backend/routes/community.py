import os
import sys
from datetime import datetime

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from flask import Blueprint, request, jsonify  # noqa: E402
from flask_jwt_extended import jwt_required, get_jwt_identity  # noqa: E402
from sqlalchemy import or_  # noqa: E402
from extensions import db  # noqa: E402
from models.community import Post, Comment, Like  # noqa: E402

community_bp = Blueprint('community', __name__, url_prefix='/api/community')


@community_bp.route('/posts', methods=['GET'])
@jwt_required()
def get_posts():
    """Get community posts with optional search and filters."""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 20, type=int)
    search = request.args.get('search', '').strip()
    activity_type = request.args.get('activity_type')
    location = request.args.get('location')

    query = Post.query.filter_by(is_published=True)

    if search:
        query = query.filter(
            or_(
                Post.title.ilike(f'%{search}%'),
                Post.description.ilike(f'%{search}%'),
                Post.tags.ilike(f'%{search}%')
            )
        )
    if activity_type:
        query = query.filter_by(activity_type=activity_type)
    if location:
        query = query.filter(Post.location.ilike(f'%{location}%'))

    pagination = query.order_by(Post.created_at.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )

    return jsonify({
        'posts': [p.to_dict() for p in pagination.items],
        'total': pagination.total,
        'pages': pagination.pages,
        'current_page': page
    }), 200


@community_bp.route('/posts', methods=['POST'])
@jwt_required()
def create_post():
    """Create a new community post."""
    user_id = int(get_jwt_identity())
    data = request.get_json()

    if not data or not data.get('title') or not data.get('description'):
        return jsonify({'error': 'Title and description are required.'}), 400

    # Parse travel_date if provided
    travel_date = None
    if data.get('travel_date'):
        travel_date = datetime.strptime(
            data['travel_date'], '%Y-%m-%d'
        ).date()

    # Parse tags and images
    tags = data.get('tags')
    if isinstance(tags, list):
        tags = ','.join(tags)

    images = data.get('images')
    if isinstance(images, list):
        images = ','.join(images)

    post = Post(
        user_id=user_id,
        title=data['title'],
        description=data['description'],
        location=data.get('location'),
        activity_type=data.get('activity_type'),
        budget_range=data.get('budget_range'),
        travel_date=travel_date,
        rating=data.get('rating'),
        tags=tags,
        images=images
    )
    db.session.add(post)
    db.session.commit()
    return jsonify({'message': 'Post created.', 'post': post.to_dict()}), 201


@community_bp.route('/posts/<int:post_id>', methods=['GET'])
@jwt_required()
def get_post(post_id):
    """Get a single post with comments."""
    post = db.session.get(Post, post_id)
    if not post:
        return jsonify({'error': 'Post not found.'}), 404

    post_data = post.to_dict()
    comments = post.comments.order_by(Comment.created_at.desc())
    post_data['comments'] = [c.to_dict() for c in comments]

    user_id = int(get_jwt_identity())
    like = Like.query.filter_by(post_id=post_id, user_id=user_id).first()
    post_data['is_liked'] = like is not None

    return jsonify({'post': post_data}), 200


@community_bp.route('/posts/<int:post_id>', methods=['DELETE'])
@jwt_required()
def delete_post(post_id):
    """Delete own post."""
    user_id = int(get_jwt_identity())
    post = Post.query.filter_by(id=post_id, user_id=user_id).first()
    if not post:
        return jsonify({'error': 'Post not found or unauthorized.'}), 404

    db.session.delete(post)
    db.session.commit()
    return jsonify({'message': 'Post deleted.'}), 200


@community_bp.route('/posts/<int:post_id>/like', methods=['POST'])
@jwt_required()
def toggle_like(post_id):
    """Like or unlike a post."""
    user_id = int(get_jwt_identity())
    post = db.session.get(Post, post_id)
    if not post:
        return jsonify({'error': 'Post not found.'}), 404

    existing = Like.query.filter_by(post_id=post_id, user_id=user_id).first()
    if existing:
        db.session.delete(existing)
        db.session.commit()
        return jsonify({
            'message': 'Unliked.',
            'liked': False,
            'like_count': post.like_count
        }), 200

    like = Like(post_id=post_id, user_id=user_id)
    db.session.add(like)
    db.session.commit()
    return jsonify({
        'message': 'Liked.',
        'liked': True,
        'like_count': post.like_count
    }), 201


@community_bp.route('/posts/<int:post_id>/comments', methods=['POST'])
@jwt_required()
def add_comment(post_id):
    """Add a comment to a post."""
    user_id = int(get_jwt_identity())
    post = db.session.get(Post, post_id)
    if not post:
        return jsonify({'error': 'Post not found.'}), 404

    data = request.get_json()
    if not data or not data.get('content'):
        return jsonify({'error': 'Content is required.'}), 400

    comment = Comment(
        post_id=post_id,
        user_id=user_id,
        content=data['content']
    )
    db.session.add(comment)
    db.session.commit()
    return jsonify({
        'message': 'Comment added.',
        'comment': comment.to_dict()
    }), 201


@community_bp.route(
    '/posts/<int:post_id>/comments/<int:comment_id>',
    methods=['DELETE']
)
@jwt_required()
def delete_comment(post_id, comment_id):
    """Delete own comment."""
    user_id = int(get_jwt_identity())
    comment = Comment.query.filter_by(
        id=comment_id,
        post_id=post_id,
        user_id=user_id
    ).first()

    if not comment:
        return jsonify({'error': 'Comment not found or unauthorized.'}), 404

    db.session.delete(comment)
    db.session.commit()
    return jsonify({'message': 'Comment deleted.'}), 200
