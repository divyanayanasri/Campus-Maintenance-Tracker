
from flask import Blueprint, request, jsonify
import mysql.connector
from configurations.database import get_db_connection


patch_bp = Blueprint("patch", __name__)

VALID_STATUSES = ["open", "in_progress", "resolved"]


# PATCH API - Update maintenance request status
@patch_bp.route("/requests/<int:request_id>/status", methods=["PATCH"])
def update_status(request_id):

    data = request.get_json(silent=True)

    # Check JSON data
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON data"}), 400

    status = data.get("status")

    # Validate status
    if not isinstance(status, str) or status not in VALID_STATUSES:
        return jsonify({"error": "Invalid status"}), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        # Check whether request exists
        cursor.execute(
            "SELECT * FROM maintenance_requests WHERE request_id = %s",
            (request_id,)
        )

        existing_request = cursor.fetchone()

        if existing_request is None:
            return jsonify({"error": "Request not found"}), 404

        # Update status
        query = """
            UPDATE maintenance_requests
            SET status = %s
            WHERE request_id = %s
        """

        cursor.execute(query, (status, request_id))
        connection.commit()

        # Retrieve updated record
        cursor.execute(
            "SELECT * FROM maintenance_requests WHERE request_id = %s",
            (request_id,)
        )

        updated_request = cursor.fetchone()

        return jsonify(updated_request), 200

    except mysql.connector.Error:
        return jsonify({"error": "Database operation failed"}), 500

    finally:
        if cursor:
            cursor.close()

        if connection and connection.is_connected():
            connection.close()
