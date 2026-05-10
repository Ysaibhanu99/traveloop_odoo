"""Shared Flask extension instances.

These are initialized without an app and later bound via init_app() in app.py.
This module has no external dependencies beyond the Flask extensions themselves.
"""

from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_bcrypt import Bcrypt
from flask_cors import CORS

db = SQLAlchemy()
jwt = JWTManager()
bcrypt = Bcrypt()
cors = CORS()
