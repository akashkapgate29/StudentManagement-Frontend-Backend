# Student Management - React Frontend

A React frontend for the Spring Boot Student Management REST API.

## Project Structure

```
student-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                    # App entry point
    ├── App.jsx                     # Root component
    ├── App.css                     # All styles
    ├── services/
    │   └── studentService.js       # API calls (GET, POST, PUT, DELETE)
    ├── hooks/
    │   └── useStudents.js          # State management hook
    ├── pages/
    │   └── StudentsPage.jsx        # Main page
    └── components/
        ├── StudentTable.jsx        # Data table
        ├── StudentForm.jsx         # Add / Edit modal form
        ├── ConfirmDialog.jsx       # Delete confirmation dialog
        ├── StatsBar.jsx            # Summary stats (total, avg grade, etc.)
        └── Toast.jsx               # Success / error notifications
```

## Setup & Run

### 1. Prerequisites
- Node.js 16+ installed
- Spring Boot backend running on `http://localhost:8080`

### 2. Install dependencies
```bash
cd student-app
npm install
```

### 3. Start the dev server
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## API Integration

All API calls go to `http://localhost:8080/api/students`.

| Action         | Method | Endpoint                  |
|----------------|--------|---------------------------|
| Get all        | GET    | /api/students             |
| Get by ID      | GET    | /api/students/{id}        |
| Create         | POST   | /api/students             |
| Update         | PUT    | /api/students/{id}        |
| Delete         | DELETE | /api/students/{id}        |

## Features

- View all students in a table
- Search by name, email, or course
- Add new student (with validation)
- Edit existing student
- Delete with confirmation dialog
- Server-side validation errors shown inline in the form
- Grade color coding: green (8-10), yellow (5-7), red (1-4)
- Stats bar: total students, average grade, top grade, courses
- Toast notifications for all actions

## CORS Note

Your `StudentController.java` already has:
```java
@CrossOrigin(origins = "http://localhost:3000")
```
So CORS is already configured for this frontend.
