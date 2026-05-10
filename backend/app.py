import os
import sys

# ── Ensure the backend directory is on sys.path so all internal
#    imports (extensions, models, routes) resolve correctly regardless
#    of how the app is launched.
_BACKEND_DIR = os.path.dirname(os.path.abspath(__file__))
if _BACKEND_DIR not in sys.path:
    sys.path.insert(0, _BACKEND_DIR)

from flask import Flask  # noqa: E402
from config import config_by_name  # noqa: E402
from extensions import db, jwt, bcrypt, cors  # noqa: E402


def create_app(config_name='dev'):
    """Application factory."""
    app = Flask(__name__, static_folder=None)
    app.config.from_object(config_by_name[config_name])

    # ── Initialize extensions
    db.init_app(app)
    jwt.init_app(app)
    bcrypt.init_app(app)
    cors.init_app(app, resources={r"/api/*": {"origins": "*"}})

    # ── Register blueprints
    from routes.auth import auth_bp
    from routes.trips import trips_bp
    from routes.packing import packing_bp
    from routes.community import community_bp
    from routes.expenses import expenses_bp
    from routes.admin import admin_bp
    from routes.trips import destinations_bp  # Exported from trips.py

    app.register_blueprint(auth_bp)
    app.register_blueprint(trips_bp)
    app.register_blueprint(packing_bp)
    app.register_blueprint(community_bp)
    app.register_blueprint(expenses_bp)
    app.register_blueprint(admin_bp)
    app.register_blueprint(destinations_bp)

    # ── Create tables & seed default admin
    with app.app_context():
        # Import all models so SQLAlchemy registers them
        from models.user import User  # noqa: F811
        from models.trip import Trip, TripStop, ItineraryItem  # noqa: F401
        from models.packing import PackingItem  # noqa: F401
        from models.community import Post, Comment, Like  # noqa: F401
        from models.expense import Expense  # noqa: F401

        db.create_all()

        if not User.query.filter_by(role='ADMIN').first():
            admin = User(
                full_name='Admin',
                email='admin@traveloop.com',
                role='ADMIN'
            )
            admin.set_password('admin123')
            db.session.add(admin)
            db.session.commit()
            print(" * Seeded default admin: admin@traveloop.com / admin123")

    # ── Health-check endpoint
    @app.route('/api/health')
    def health():
        return {'status': 'ok', 'message': 'Traveloop API is running.'}, 200

    return app


if __name__ == '__main__':
    app = create_app('dev')
    app.run(host='0.0.0.0', port=5000, debug=True)
