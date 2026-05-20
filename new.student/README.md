# Student Database Management System (SDMS)

An interactive, responsive, and visually premium SQL-based web application to store, manage, and retrieve student-related records. Built using standard client-side technologies, this application runs a fully-functional SQLite-like relational database engine (**AlaSQL**) directly in the browser. 

This enables you to write custom SQL queries, perform joins, execute updates, and view real-time table results with zero local backend installations or database configuration.

---

## 🌟 Key Features

1. **Interactive SQL Terminal & Console:**
   - Write custom queries (`SELECT`, `INSERT`, `UPDATE`, `DELETE`, `CREATE TABLE`).
   - Standard output rendering in a responsive, alternating-row data table.
   - Built-in SQL history logs and syntax error debugging.
   - Instant export of query results to **CSV** or **JSON** formats.
   - A curated SQL Query Book containing pre-written basic, intermediate, and advanced queries (e.g. multi-table joins, subqueries, and aggregations) with single-click execution.

2. **Visual Administrative Console (Dual-Mode):**
   - **Student Registry Form:** Insert and update student records.
   - **Academics Form:** Input grades and subjects. Calculates A+, A, B, C, D, and F letter grades automatically.
   - **Attendance Logs:** Record present/absent statuses for students on specific dates.
   - **Financial Ledger:** Track tuition billing, amount paid, and outstanding balances.
   - **Live SQL Translator:** Visually filling out any form displays the exact SQL query being generated in real-time. You can run the query directly, or copy it to the SQL Workspace to experiment further. Includes a cascading delete option.

3. **Interactive Student Lookup Portal:**
   - Select a student to generate a comprehensive digital report card.
   - Features dynamic progress gauges for attendance percentages, GPA calculations, and fee balances.
   - Displays a dedicated log of the exact SQL commands used behind the scenes to retrieve that specific student's datasets.

4. **Visual Schema Map (ER Diagram):**
   - Displays database structures for all five relational tables (`Student`, `Course`, `Marks`, `Attendance`, `Fees`).
   - Lists columns, data types, primary keys (PK), and foreign keys (FK).
   - **Interactive Highlighting:** Hovering over any column or relation highlights foreign key connections across the database layout.

5. **MySQL Workbench Data Portability:**
   - Click **"Export SQL Dump"** to compile the current state of the database into a standard `.sql` script.
   - The generated script contains standard `CREATE TABLE` and `INSERT INTO` commands, making it fully ready to import into a local **MySQL Server** or inspect inside **MySQL Workbench**.

---

## 📁 Repository Structure

- `index.html` - The single-page application structure, UI views, forms, and inline SVGs.
- `styles.css` - Custom CSS design tokens, layouts, glassmorphic styles, terminal environments, and animations.
- `app.js` - Database initialization, mock data seeding, SQL runner mechanics, form binds, exports, and chart controls.
- `alasql.min.js` - The browser-based SQL engine (MIT License, pure JavaScript, offline-friendly).
- `README.md` - Project documentation and guides.

---

## 🛠️ Database Schema Definition

```text
STUDENT (student_id [PK], name, gender, dob, phone, address)
   │
   ├──< MARKS (mark_id [PK], student_id [FK], subject, marks, grade)
   │
   ├──< ATTENDANCE (attendance_id [PK], student_id [FK], date, status)
   │
   └──< FEES (fee_id [PK], student_id [FK], total_amount, paid_amount, due_date, status)

COURSE (course_id [PK], course_name, duration)
```

---

## 🚀 How to Run Locally

Since the application runs entirely client-side, there are no compilers, Node servers, or heavy tools to configure:

### Option A: Direct Open
Double-click `index.html` to open the app directly inside any web browser (Chrome, Edge, Firefox, Safari).

### Option B: Local Development Server (Recommended)
If you want to run it via a local development server, you can use Python or Node:
- **Python 3:** Run `python -m http.server 8000` in the directory, then navigate to `http://localhost:8000`.
- **Node (npx):** Run `npx serve` in the directory, then navigate to `http://localhost:3000`.

---

## 📦 How to Upload to GitHub

Follow these steps to upload these files to your GitHub profile:

1. Create a new repository on [GitHub](https://github.com/new). Give it a name like `student-database-management-system`. Do not initialize it with a README.
2. Open your terminal or Git Bash inside the project folder and run:

```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Create the initial commit
git commit -m "Initial commit: Complete Student Database Management System with SQL Workspace"

# Rename default branch to main
git branch -M main

# Link your local repository to GitHub (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push codebase to GitHub
git push -u origin main
```

---

## 📝 Technologies Used
* **Core:** HTML5, CSS3 (Vanilla), ES6+ JavaScript
* **Database Engine:** AlaSQL (Pure JS SQL database engine)
* **Fonts:** Google Fonts (`Inter`, `Outfit`, and `Fira Code`)
* **Icons:** Custom vector inline SVGs
