"""
Test settings for FoodExpress.

Uses an in-memory SQLite database so the test suite can run without
needing CREATE DATABASE privileges on the MySQL server.

Usage:
    python manage.py test --settings=config.settings_test
"""

from .settings import *  # noqa: F401,F403


DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'test_db.sqlite3',  # noqa: F405
    }
}
