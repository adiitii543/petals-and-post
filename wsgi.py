"""WSGI entry point for PythonAnywhere / gunicorn."""
from app import app as application

if __name__ == "__main__":
    application.run()
