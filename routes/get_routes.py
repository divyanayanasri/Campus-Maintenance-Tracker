
from flask import Blueprint, request, jsonify
import mysql.connector
from configurations.database import get_db_connection


get_bp = Blueprint("get", __name__)

VALID_STATUSES = ["open", "in_progress", "resolved"]


# GET API - Retrieve all or filtered maintenance requests
@get_bp.route("/requests", methods=["GET"])
def get_requests():

    status = request.args.get("status")

    # Validate status if filter is provided
    if status is not None and status not in VALID_STATUSES:
        return jsonify({"error": "Invalid status"}), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        if status:
            query = """
                SELECT * FROM maintenance_requests
                WHERE status = %s
            """
            cursor.execute(query, (status,))
        else:
            query = "SELECT * FROM maintenance_requests"
            cursor.execute(query)

        requests = cursor.fetchall()

        return jsonify(requests), 200

    except mysql.connector.Error:
        return jsonify({"error": "Database operation failed"}), 500

    finally:
        if cursor:
            cursor.close()

        if connection and connection.is_connected():
            connection.close()
