
from flask import Blueprint, request, jsonify
import mysql.connector
from configurations.database import get_db_connection


post_bp = Blueprint("post", __name__)


# POST API - Create a new maintenance request
@post_bp.route("/requests", methods=["POST"])
def create_request():

    data = request.get_json(silent=True)

    # Check whether valid JSON is provided
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON data"}), 400

    location = data.get("location")
    description = data.get("description")

    # Validate input types
    if not isinstance(location, str) or not isinstance(description, str):
        return jsonify({"error": "Location and description must be text"}), 400

    location = location.strip()
    description = description.strip()

    # Check empty values
    if not location or not description:
        return jsonify({"error": "Location and description are required"}), 400

    # Check maximum length
    if len(location) > 100 or len(description) > 255:
        return jsonify({"error": "Input length exceeded"}), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        query = """
            INSERT INTO maintenance_requests (location, description)
            VALUES (%s, %s)
        """

        cursor.execute(query, (location, description))
        connection.commit()

        response = {
            "request_id": cursor.lastrowid,
            "location": location,
            "description": description,
            "status": "open"
        }

        return jsonify(response), 201

    except mysql.connector.Error:
        return jsonify({"error": "Database operation failed"}), 500

    finally:
        if cursor:
            cursor.close()

        if connection and connection.is_connected():
            connection.close()
