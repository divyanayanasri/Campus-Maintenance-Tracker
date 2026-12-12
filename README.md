# FixTrack – Campus Maintenance Tracker

## Project Overview

FixTrack is a web-based Campus Maintenance Tracking System developed to manage and monitor maintenance complaints within a college campus.

Students can submit maintenance requests by providing the location and description of the problem. The system stores these requests in a MySQL database and allows users to view, filter and update their status.

The application is developed using Python Flask for the backend, MySQL for database management, and HTML, CSS and JavaScript for the frontend.

## Features

- **Submit Maintenance Requests:** Students can report campus maintenance issues by entering the location and problem description.
- **View All Requests:** Display all submitted maintenance complaints.
- **Filter Requests:** Filter complaints based on their status.
- **Update Request Status:** Update the status of a maintenance request.
- **Dashboard:** Display total, open, in-progress and resolved request counts.
- **Search Requests:** Search complaints using their ID, location or description.
- **Database Storage:** Store requests permanently using MySQL.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | REST API development |
| MySQL | Database management |
| mysql-connector-python | Python and MySQL connectivity |
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Frontend interactions and API communication |
| Postman | API testing |
| Git and GitHub | Version control |

## Project Structure

```text
Campus-Maintenance-Tracker/
│
├── configurations/
│   └── database.py
│
├── routes/
│   ├── post_routes.py
│   ├── get_routes.py
│   └── patch_routes.py
│
├── templates/
│   └── index.html
│
├── static/
│   ├── CSS/
│   │   └── style.css
│   │
│   └── JS/
│       └── script.js
│
├── app.py
├── schema.sql
├── requirements.txt
├── .gitignore
└── README.md
```

## Database Design

**Database Name:** `campus_maintenance`

**Table Name:** `maintenance_requests`

| Column | Data Type | Description |
|---|---|---|
| request_id | INT | Primary key with auto-increment |
| location | VARCHAR(100) | Campus location of the issue |
| description | VARCHAR(255) | Description of the maintenance problem |
| status | VARCHAR(20) | Current request status |

### Allowed Request Statuses

- `open`
- `in_progress`
- `resolved`

New maintenance requests are created with the default status `open`.

## REST API Endpoints

The Flask backend provides the following API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/requests` | Create a new maintenance request |
| GET | `/requests` | Retrieve all maintenance requests |
| GET | `/requests?status=open` | Retrieve requests filtered by status |
| PATCH | `/requests/<request_id>/status` | Update a request's status |

### 1. Create a Maintenance Request

**POST** `/requests`

Request body:

```json
{
    "location": "Block B, Room 204",
    "description": "Ceiling fan is not working"
}
```

A successful request returns HTTP status `201 Created`.

### 2. Retrieve All Requests

**GET** `/requests`

Returns all maintenance requests stored in the database.

### 3. Filter Requests

**GET** `/requests?status=open`

Returns requests matching the specified status.

Supported filters:
- open
- in_progress
- resolved

### 4. Update Request Status

**PATCH** `/requests/1/status`

Request body:

```json
{
    "status": "in_progress"
}
```

Updates the status of the specified maintenance request.

## Error Handling

The application handles the following error conditions:

| HTTP Status | Description |
|---|---|
| 400 | Invalid input, missing fields or invalid status |
| 404 | Maintenance request not found |
| 201 | Maintenance request successfully created |
| 200 | Request successfully retrieved or updated |

## Installation and Setup

### Prerequisites

- Python 3 installed
- MySQL Server installed
- MySQL Workbench (optional)
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/divyanayanasri/Campus-Maintenance-Tracker.git
```

Navigate to the project directory:

```bash
cd Campus-Maintenance-Tracker
```

### Step 2: Create a Virtual Environment

```bash
python -m venv venv
```

Activate it on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Configure the Database

1. Open MySQL Workbench.
2. Execute the SQL statements in `schema.sql`.
3. Ensure the `campus_maintenance` database and `maintenance_requests` table are created.

Set your MySQL password in PowerShell:

```powershell
$env:DB_PASSWORD="your_mysql_password"
```

If your local MySQL root account has no password, use an empty value.

### Step 5: Run the Application

```bash
python app.py
```

Open the application in your browser:

```text
http://127.0.0.1:5000/
```

## Testing

The REST APIs can be tested using Postman.

The following scenarios should be tested:

1. Create a maintenance request.
2. Retrieve all maintenance requests.
3. Filter requests by status.
4. Update a request from open to in_progress.
5. Update a request from in_progress to resolved.
6. Submit invalid or incomplete request data.
7. Update a request using a non-existing ID.
8. Restart the application and verify database persistence.

## Future Enhancements

- Student and administrator login authentication.
- Role-based access for students and maintenance staff.
- Image uploads for maintenance complaints.
- Email or notification updates when complaint statuses change.
- Request priority and urgency classification.
- Reports and analytics for campus maintenance activities.

## Author

**Developed as a student project**

Project: Campus Maintenance Tracker – FixTrack

GitHub Repository: https://github.com/divyanayanasri/Campus-Maintenance-Tracker

