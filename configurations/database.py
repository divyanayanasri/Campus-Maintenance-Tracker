
import mysql.connector
import os


# Function to connect to MySQL database
def get_db_connection():

    connection = mysql.connector.connect(
        host="localhost",
        user="root",
        password=os.getenv("DB_PASSWORD", "Pooja@1307"),
        database="campus_maintenance"
    )

    return connection
