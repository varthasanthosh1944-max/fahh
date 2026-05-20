/* ==========================================================================
   Apex Academy SDMS - Core Application JavaScript
   ========================================================================== */

(function () {
    'use strict';

    // Application state
    const state = {
        activeTab: 'dashboard',
        sqlHistory: [],
        lastGeneratedSql: '',
        activeFormType: 'student-form'
    };

    // UI Elements lookup helper
    const el = (id) => document.getElementById(id);

    // Initialize Database and Seed Data
    function initDatabase() {
        try {
            // Drop tables if they exist to start fresh
            alasql('DROP TABLE IF EXISTS Attendance;');
            alasql('DROP TABLE IF EXISTS Marks;');
            alasql('DROP TABLE IF EXISTS Fees;');
            alasql('DROP TABLE IF EXISTS Student;');
            alasql('DROP TABLE IF EXISTS Course;');

            // 1. Create Tables
            alasql(`
                CREATE TABLE Student (
                    student_id INT PRIMARY KEY,
                    name VARCHAR(50),
                    gender VARCHAR(10),
                    dob DATE,
                    phone VARCHAR(15),
                    address VARCHAR(100)
                );
            `);

            alasql(`
                CREATE TABLE Course (
                    course_id INT PRIMARY KEY,
                    course_name VARCHAR(50),
                    duration VARCHAR(20)
                );
            `);

            alasql(`
                CREATE TABLE Marks (
                    mark_id INT PRIMARY KEY,
                    student_id INT,
                    subject VARCHAR(50),
                    marks INT,
                    grade VARCHAR(5)
                );
            `);

            alasql(`
                CREATE TABLE Attendance (
                    attendance_id INT PRIMARY KEY,
                    student_id INT,
                    date DATE,
                    status VARCHAR(10)
                );
            `);

            alasql(`
                CREATE TABLE Fees (
                    fee_id INT PRIMARY KEY,
                    student_id INT,
                    total_amount DECIMAL,
                    paid_amount DECIMAL,
                    due_date DATE,
                    status VARCHAR(15)
                );
            `);

            logSystemSql("INITIALIZE", "Database tables Student, Course, Marks, Attendance, Fees created successfully.");

            // 2. Insert Courses
            alasql("INSERT INTO Course VALUES (10, 'Computer Science', '4 Years');");
            alasql("INSERT INTO Course VALUES (20, 'Information Technology', '4 Years');");
            alasql("INSERT INTO Course VALUES (30, 'Electronics Engineering', '4 Years');");

            // 3. Insert Students
            alasql("INSERT INTO Student VALUES (101, 'Rahul Kumar', 'Male', '2004-05-10', '9876543210', 'Hyderabad, Telangana');");
            alasql("INSERT INTO Student VALUES (102, 'Priya Sharma', 'Female', '2005-02-14', '9988776655', 'Bangalore, Karnataka');");
            alasql("INSERT INTO Student VALUES (103, 'David Miller', 'Male', '2004-09-22', '9122334455', 'Chennai, Tamil Nadu');");
            alasql("INSERT INTO Student VALUES (104, 'Sneha Reddy', 'Female', '2005-07-30', '8877665544', 'Hyderabad, Telangana');");
            alasql("INSERT INTO Student VALUES (105, 'John Doe', 'Male', '2003-12-05', '9000111222', 'Pune, Maharashtra');");
            alasql("INSERT INTO Student VALUES (106, 'Sarah Connor', 'Female', '2005-11-18', '7766554433', 'New Delhi, Delhi');");

            // 4. Insert Academic Marks
            // Student 101 (Rahul)
            alasql("INSERT INTO Marks VALUES (1, 101, 'Mathematics', 85, 'A');");
            alasql("INSERT INTO Marks VALUES (2, 101, 'Physics', 78, 'B');");
            alasql("INSERT INTO Marks VALUES (3, 101, 'Chemistry', 82, 'A');");
            alasql("INSERT INTO Marks VALUES (4, 101, 'Computer Science', 92, 'A+');");
            alasql("INSERT INTO Marks VALUES (5, 101, 'English', 70, 'C');");

            // Student 102 (Priya)
            alasql("INSERT INTO Marks VALUES (6, 102, 'Mathematics', 95, 'A+');");
            alasql("INSERT INTO Marks VALUES (7, 102, 'Physics', 88, 'A');");
            alasql("INSERT INTO Marks VALUES (8, 102, 'Chemistry', 90, 'A+');");
            alasql("INSERT INTO Marks VALUES (9, 102, 'Computer Science', 98, 'A+');");
            alasql("INSERT INTO Marks VALUES (10, 102, 'English', 85, 'A');");

            // Student 103 (David)
            alasql("INSERT INTO Marks VALUES (11, 103, 'Mathematics', 55, 'D');");
            alasql("INSERT INTO Marks VALUES (12, 103, 'Physics', 62, 'C');");
            alasql("INSERT INTO Marks VALUES (13, 103, 'Chemistry', 58, 'D');");
            alasql("INSERT INTO Marks VALUES (14, 103, 'Computer Science', 72, 'B');");
            alasql("INSERT INTO Marks VALUES (15, 103, 'English', 65, 'C');");

            // Student 104 (Sneha)
            alasql("INSERT INTO Marks VALUES (16, 104, 'Mathematics', 74, 'B');");
            alasql("INSERT INTO Marks VALUES (17, 104, 'Physics', 81, 'A');");
            alasql("INSERT INTO Marks VALUES (18, 104, 'Chemistry', 79, 'B');");
            alasql("INSERT INTO Marks VALUES (19, 104, 'Computer Science', 88, 'A');");
            alasql("INSERT INTO Marks VALUES (20, 104, 'English', 90, 'A+');");

            // Student 105 (John)
            alasql("INSERT INTO Marks VALUES (21, 105, 'Mathematics', 42, 'F');");
            alasql("INSERT INTO Marks VALUES (22, 105, 'Physics', 50, 'D');");
            alasql("INSERT INTO Marks VALUES (23, 105, 'Chemistry', 48, 'F');");
            alasql("INSERT INTO Marks VALUES (24, 105, 'Computer Science', 60, 'C');");
            alasql("INSERT INTO Marks VALUES (25, 105, 'English', 55, 'D');");

            // Student 106 (Sarah)
            alasql("INSERT INTO Marks VALUES (26, 106, 'Mathematics', 89, 'A');");
            alasql("INSERT INTO Marks VALUES (27, 106, 'Physics', 84, 'A');");
            alasql("INSERT INTO Marks VALUES (28, 106, 'Chemistry', 86, 'A');");
            alasql("INSERT INTO Marks VALUES (29, 106, 'Computer Science', 91, 'A+');");
            alasql("INSERT INTO Marks VALUES (30, 106, 'English', 83, 'B');");

            // 5. Insert Attendance Records (Present / Absent logs)
            let attId = 1;
            const dates = ['2026-05-15', '2026-05-16', '2026-05-17', '2026-05-18', '2026-05-19'];
            const studentIds = [101, 102, 103, 104, 105, 106];

            // Assign attendance records
            studentIds.forEach(sid => {
                dates.forEach((d, idx) => {
                    let status = 'Present';
                    // Introduce a few realistic absences
                    if (sid === 101 && idx === 2) status = 'Absent';
                    if (sid === 103 && (idx === 1 || idx === 3)) status = 'Absent';
                    if (sid === 105 && (idx === 0 || idx === 2 || idx === 4)) status = 'Absent';
                    if (sid === 106 && idx === 4) status = 'Absent';
                    
                    alasql(`INSERT INTO Attendance VALUES (${attId++}, ${sid}, '${d}', '${status}');`);
                });
            });

            // 6. Insert Fees Statements
            alasql("INSERT INTO Fees VALUES (1, 101, 4500.00, 4500.00, '2026-06-01', 'Paid');");
            alasql("INSERT INTO Fees VALUES (2, 102, 4500.00, 3000.00, '2026-06-01', 'Partial');");
            alasql("INSERT INTO Fees VALUES (3, 103, 4500.00, 0.00, '2026-06-01', 'Unpaid');");
            alasql("INSERT INTO Fees VALUES (4, 104, 4500.00, 4500.00, '2026-06-01', 'Paid');");
            alasql("INSERT INTO Fees VALUES (5, 105, 4500.00, 1500.00, '2026-06-01', 'Partial');");
            alasql("INSERT INTO Fees VALUES (6, 106, 4500.00, 4500.00, '2026-06-01', 'Paid');");

            logSystemSql("SEED DATA", "Loaded mock courses, students, grading registers, attendance history, and fee details.");
            showToast("Database reset and seeded with mock records!", "success");
            
            // Re-render UI components
            updateGlobalKpis();
            loadDashboardQueries();
            populateFormDropdowns();
            
        } catch (error) {
            console.error("Database initialization failed", error);
            showToast("Error creating database: " + error.message, "danger");
        }
    }

    // Helper: System SQL Command Log Printer
    function logSystemSql(action, msg, timeMs = 0) {
        const timestamp = new Date().toLocaleTimeString();
        const logsBox = el("sql-log-terminal");
        if (!logsBox) return;

        let cleanAction = action.toUpperCase();
        let colorClass = "term-prompt";
        if (cleanAction === "ERROR") colorClass = "term-prompt term-err";

        const logLine = document.createElement("div");
        logLine.className = "terminal-line";
        logLine.innerHTML = `
            <span class="term-time">[${timestamp}]</span>
            <span class="${colorClass}">${cleanAction}&gt;</span>
            <div class="term-sql">${msg} ${timeMs ? `<span class="text-muted">(${timeMs}ms)</span>` : ''}</div>
        `;
        
        logsBox.appendChild(logLine);
        logsBox.scrollTop = logsBox.scrollHeight;
    }

    // Custom Toast Notification System
    function showToast(message, type = "info") {
        const container = el("toast-container");
        if (!container) return;

        const toast = document.createElement("div");
        toast.className = `toast ${type}`;
        
        // Pick icon based on toast class
        let iconSvg = '';
        if (type === 'success') {
            iconSvg = `<svg class="btn-icon text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
        } else if (type === 'danger') {
            iconSvg = `<svg class="btn-icon text-danger" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
        } else {
            iconSvg = `<svg class="btn-icon text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
        }

        toast.innerHTML = `
            ${iconSvg}
            <div class="toast-msg">${message}</div>
        `;
        
        container.appendChild(toast);

        // Slide out and remove
        setTimeout(() => {
            toast.style.animation = "toastSlideIn 0.25s ease-in reverse forwards";
            setTimeout(() => toast.remove(), 250);
        }, 3000);
    }

    // Refresh Global KPI metrics from SQL Queries
    function updateGlobalKpis() {
        try {
            // 1. Total Students
            const resStudents = alasql("SELECT COUNT(*) AS cnt FROM Student;");
            el("kpi-total-students").textContent = resStudents[0]?.cnt || 0;

            // 2. Active Courses
            const resCourses = alasql("SELECT COUNT(*) AS cnt FROM Course;");
            el("kpi-total-courses").textContent = resCourses[0]?.cnt || 0;

            // 3. Average Attendance
            const resAttendance = alasql("SELECT status, COUNT(*) AS cnt FROM Attendance GROUP BY status;");
            let presentCount = 0;
            let totalLogged = 0;
            resAttendance.forEach(row => {
                totalLogged += row.cnt;
                if (row.status === 'Present') presentCount = row.cnt;
            });
            const pct = totalLogged > 0 ? Math.round((presentCount / totalLogged) * 100) : 0;
            el("kpi-avg-attendance").textContent = `${pct}%`;

            // 4. Outstanding Dues
            const resDues = alasql("SELECT SUM(total_amount - paid_amount) AS outstanding FROM Fees;");
            const outstandingVal = resDues[0]?.outstanding || 0;
            el("kpi-outstanding-dues").textContent = `$${outstandingVal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;

        } catch (e) {
            console.error("Failed to compile dashboard metrics", e);
        }
    }

    // Populate drop down menus for visual input forms
    function populateFormDropdowns() {
        const studentDropdowns = [
            el("admin-mark-student"),
            el("admin-att-student"),
            el("admin-fee-student"),
            el("student-portal-search-select")
        ];

        try {
            const students = alasql("SELECT student_id, name FROM Student ORDER BY name;");
            
            studentDropdowns.forEach(dd => {
                if (!dd) return;
                // Preserve the default placeholder option
                const firstOpt = dd.options[0];
                dd.innerHTML = '';
                if (firstOpt) dd.appendChild(firstOpt);

                students.forEach(s => {
                    const opt = document.createElement("option");
                    opt.value = s.student_id;
                    opt.textContent = `${s.name} (${s.student_id})`;
                    dd.appendChild(opt);
                });
            });
        } catch (e) {
            console.error("Dropdown fill failed", e);
        }
    }

    // Dashboard dynamic items loading
    function loadDashboardQueries() {
        try {
            // 1. Load Top Academic Performers
            const queryTopPerformers = `
                SELECT s.student_id, s.name, m.subject, m.marks, m.grade
                FROM Student s
                JOIN Marks m ON s.student_id = m.student_id
                ORDER BY m.marks DESC
                LIMIT 5;
            `;
            const topPerformers = alasql(queryTopPerformers);
            const performersTbody = el("top-performers-table").querySelector("tbody");
            performersTbody.innerHTML = '';

            topPerformers.forEach(row => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td><code>${row.student_id}</code></td>
                    <td><strong>${row.name}</strong></td>
                    <td>${row.subject}</td>
                    <td><span class="text-primary font-bold">${row.marks}</span></td>
                    <td><span class="card-badge ${row.grade.includes('A') ? 'bg-success-soft' : row.grade.includes('F') ? 'bg-danger-soft' : 'bg-primary-soft'}">${row.grade}</span></td>
                `;
                performersTbody.appendChild(tr);
            });

            // 2. Load Grade Distribution Stats
            const queryGradeDist = `
                SELECT grade, COUNT(*) as grade_count
                FROM Marks
                GROUP BY grade
                ORDER BY grade;
            `;
            const gradeStats = alasql(queryGradeDist);
            const distContainer = el("grade-distribution-list");
            distContainer.innerHTML = '';

            // Grouping counts into general A, B, C, D, F buckets for simple rendering
            const buckets = { 'A': 0, 'B': 0, 'C': 0, 'D': 0, 'F': 0 };
            let totalGrades = 0;

            gradeStats.forEach(row => {
                let baseGrade = row.grade.charAt(0); // Handles A+, B, C etc.
                if (buckets[baseGrade] !== undefined) {
                    buckets[baseGrade] += row.grade_count;
                } else {
                    buckets['C'] += row.grade_count; // Fallback
                }
                totalGrades += row.grade_count;
            });

            Object.keys(buckets).forEach(g => {
                const count = buckets[g];
                const pct = totalGrades > 0 ? Math.round((count / totalGrades) * 100) : 0;
                
                const gradeRow = document.createElement("div");
                gradeRow.className = "grade-row";
                gradeRow.innerHTML = `
                    <span class="grade-label">${g}</span>
                    <div class="grade-bar-track">
                        <div class="grade-bar-fill ${g}" style="width: ${pct}%"></div>
                    </div>
                    <span class="grade-count">${count}</span>
                `;
                distContainer.appendChild(gradeRow);
            });

        } catch (e) {
            console.error("Dashboard charts load failed", e);
        }
    }

    // Main SQL Execution Processor
    function executeSqlQuery(sqlText) {
        const queryClean = sqlText.trim().replace(/;+$/, '');
        if (!queryClean) return;

        const errorConsole = el("sql-error-console");
        const errorText = el("sql-error-text");
        const resultTableContainer = el("results-table-container");
        const emptyState = el("results-empty-state");
        const countLabel = el("results-count-label");
        const exportActions = el("results-export-buttons");

        // Reset display states
        errorConsole.classList.add("hidden");
        resultTableContainer.classList.add("hidden");
        emptyState.classList.add("hidden");
        exportActions.classList.add("hidden");
        countLabel.textContent = "Running query...";

        const start = performance.now();
        try {
            // Run statement in AlaSQL
            const res = alasql(sqlText);
            const timeMs = Math.round(performance.now() - start);

            // Log it in system dashboard logs
            logSystemSql("SQL RUN", sqlText, timeMs);

            // Save history
            state.sqlHistory.unshift({
                query: sqlText,
                timestamp: new Date().toLocaleTimeString(),
                success: true,
                rows: Array.isArray(res) ? res.length : 1
            });

            // Update Global Metrics since DB states modified
            updateGlobalKpis();
            loadDashboardQueries();

            // Render output
            if (Array.isArray(res)) {
                // SELECT query result
                renderResultTable(res, timeMs);
            } else {
                // INSERT, UPDATE, DELETE, CREATE result
                countLabel.textContent = `Query OK, ${res} rows affected (${timeMs}ms)`;
                emptyState.querySelector("p").textContent = `Statement executed successfully. Row count changed: ${res}.`;
                emptyState.classList.remove("hidden");
            }
            
            showToast("SQL statement executed successfully!", "success");

        } catch (error) {
            const timeMs = Math.round(performance.now() - start);
            logSystemSql("ERROR", `Query failed: ${sqlText} - Error: ${error.message}`, timeMs);
            
            // Save failure history
            state.sqlHistory.unshift({
                query: sqlText,
                timestamp: new Date().toLocaleTimeString(),
                success: false,
                rows: 0
            });

            countLabel.textContent = "Query failed";
            errorText.textContent = error.message;
            errorConsole.classList.remove("hidden");
            showToast("SQL execution failed!", "danger");
        }
    }

    // Render Database JSON rows into beautiful HTML tables
    function renderResultTable(rows, timeMs) {
        const resultTableContainer = el("results-table-container");
        const countLabel = el("results-count-label");
        const exportActions = el("results-export-buttons");
        const table = el("sql-result-table");
        const thead = table.querySelector("thead");
        const tbody = table.querySelector("tbody");

        thead.innerHTML = '';
        tbody.innerHTML = '';

        if (rows.length === 0) {
            countLabel.textContent = `Empty set (${timeMs}ms)`;
            el("results-empty-state").querySelector("p").textContent = "Query returned 0 records.";
            el("results-empty-state").classList.remove("hidden");
            return;
        }

        countLabel.textContent = `${rows.length} rows returned (${timeMs}ms)`;
        exportActions.classList.remove("hidden");
        resultTableContainer.classList.remove("hidden");

        // 1. Create Headers dynamically based on object properties
        const columns = Object.keys(rows[0]);
        const trHead = document.createElement("tr");
        columns.forEach(col => {
            const th = document.createElement("th");
            th.textContent = col;
            trHead.appendChild(th);
        });
        thead.appendChild(trHead);

        // 2. Create Row fields
        rows.forEach(row => {
            const trBody = document.createElement("tr");
            columns.forEach(col => {
                const td = document.createElement("td");
                const val = row[col];
                
                // Formatting cell content dynamically
                if (val === null || val === undefined) {
                    td.innerHTML = '<span class="text-muted">NULL</span>';
                } else if (typeof val === 'number') {
                    td.className = "text-primary font-bold";
                    td.textContent = val;
                } else {
                    td.textContent = val;
                }
                trBody.appendChild(td);
            });
            tbody.appendChild(trBody);
        });

        // Save active query rows in session storage for export scripts
        sessionStorage.setItem("last_sql_rows", JSON.stringify(rows));
    }

    // Export query results to CSV
    function exportToCsv() {
        const dataStr = sessionStorage.getItem("last_sql_rows");
        if (!dataStr) return;
        const rows = JSON.parse(dataStr);
        if (rows.length === 0) return;

        const headers = Object.keys(rows[0]).join(",");
        const csvContent = rows.map(r => 
            Object.values(r).map(v => typeof v === 'string' ? `"${v.replace(/"/g, '""')}"` : v).join(",")
        );
        const fullCsvStr = [headers, ...csvContent].join("\n");

        downloadFile(fullCsvStr, "query_results.csv", "text/csv");
        showToast("CSV file generated and downloading...", "success");
    }

    // Export query results to JSON
    function exportToJson() {
        const dataStr = sessionStorage.getItem("last_sql_rows");
        if (!dataStr) return;
        downloadFile(dataStr, "query_results.json", "application/json");
        showToast("JSON file generated and downloading...", "success");
    }

    // Core helper to trigger browser download
    function downloadFile(content, filename, contentType) {
        const blob = new Blob([content], { type: contentType + ";charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // Tab view switcher
    function navigateToTab(tabName) {
        // Toggle view sections
        document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
        document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));

        const targetPanel = el(`panel-${tabName}`);
        const targetBtn = el(`tab-btn-${tabName}`);
        
        if (targetPanel && targetBtn) {
            targetPanel.classList.add("active");
            targetBtn.classList.add("active");
            state.activeTab = tabName;

            // Update Header labels
            let title = "Dashboard Overview";
            let subtitle = "Key performance metrics and database status summaries";

            if (tabName === 'sql-workspace') {
                title = "SQL Command Center";
                subtitle = "Query, modify, and analyze students data using standard SQL syntax";
                // Focus editor
                setTimeout(() => el("sql-query-input").focus(), 100);
            } else if (tabName === 'admin-portal') {
                title = "Administrative Console";
                subtitle = "Visually register students, input marks, and record transactions";
                // Trigger form translation updates
                updateLiveSqlPreview();
            } else if (tabName === 'student-portal') {
                title = "Student Registry Lookup";
                subtitle = "Detailed lookup charts for individual student profiles";
            } else if (tabName === 'schema-viewer') {
                title = "Entity-Relationship Model";
                subtitle = "Schema diagram representing relational constraints and key definitions";
            }

            el("view-title").textContent = title;
            el("view-subtitle").textContent = subtitle;
        }
    }

    // Visual Form Logic and Live SQL Preview Generators
    function updateLiveSqlPreview() {
        const activeSubtab = document.querySelector(".sub-tab-btn.active");
        if (!activeSubtab) return;
        const formType = activeSubtab.getAttribute("data-form");
        let sql = '';

        if (formType === 'student-form') {
            const sid = el("admin-std-id").value || '101';
            const name = el("admin-std-name").value || 'Rahul Kumar';
            const gender = el("admin-std-gender").value || 'Male';
            const dob = el("admin-std-dob").value || '2004-05-10';
            const phone = el("admin-std-phone").value || '9876543210';
            const address = el("admin-std-address").value || 'Hyderabad, Telangana';

            // Check if student exists in the database
            const studentExists = alasql(`SELECT 1 FROM Student WHERE student_id = ${sid}`).length > 0;

            if (studentExists) {
                sql = `-- UPDATE Student Profile:\nUPDATE Student\nSET name = '${name}', gender = '${gender}', dob = '${dob}', phone = '${phone}', address = '${address}'\nWHERE student_id = ${sid};`;
            } else {
                sql = `-- INSERT Student Record:\nINSERT INTO Student (student_id, name, gender, dob, phone, address)\nVALUES (${sid}, '${name}', '${gender}', '${dob}', '${phone}', '${address}');`;
            }
        } 
        else if (formType === 'marks-form') {
            const sid = el("admin-mark-student").value || '101';
            const sub = el("admin-mark-subject").value || 'Mathematics';
            const score = el("admin-mark-value").value || '85';
            const grade = calculateGrade(parseInt(score)) || 'A';

            // Find next mark ID
            const nextIdRes = alasql("SELECT MAX(mark_id) AS max_id FROM Marks;");
            const nextId = (nextIdRes[0]?.max_id || 0) + 1;

            sql = `-- Add/Insert Student Subject Grade Details:\nINSERT INTO Marks (mark_id, student_id, subject, marks, grade)\nVALUES (${nextId}, ${sid}, '${sub}', ${score}, '${grade}');`;
        } 
        else if (formType === 'attendance-form') {
            const sid = el("admin-att-student").value || '101';
            const date = el("admin-att-date").value || new Date().toISOString().split('T')[0];
            const status = document.querySelector('input[name="admin-att-status"]:checked')?.value || 'Present';

            // Find next attendance ID
            const nextIdRes = alasql("SELECT MAX(attendance_id) AS max_id FROM Attendance;");
            const nextId = (nextIdRes[0]?.max_id || 0) + 1;

            sql = `-- Log Attendance Status:\nINSERT INTO Attendance (attendance_id, student_id, date, status)\nVALUES (${nextId}, ${sid}, '${date}', '${status}');`;
        } 
        else if (formType === 'fees-form') {
            const sid = el("admin-fee-student").value || '101';
            const total = el("admin-fee-total").value || '4500';
            const paid = el("admin-fee-paid").value || '4500';
            const due = el("admin-fee-due").value || '2026-06-01';
            
            let status = 'Unpaid';
            if (parseFloat(paid) >= parseFloat(total)) status = 'Paid';
            else if (parseFloat(paid) > 0) status = 'Partial';

            // Check if record exists
            const feeExists = alasql(`SELECT fee_id FROM Fees WHERE student_id = ${sid}`);
            
            if (feeExists.length > 0) {
                sql = `-- UPDATE tuition fee statements:\nUPDATE Fees\nSET total_amount = ${total}, paid_amount = ${paid}, due_date = '${due}', status = '${status}'\nWHERE student_id = ${sid};`;
            } else {
                // Find next fee ID
                const nextIdRes = alasql("SELECT MAX(fee_id) AS max_id FROM Fees;");
                const nextId = (nextIdRes[0]?.max_id || 0) + 1;
                sql = `-- Insert new tuition account:\nINSERT INTO Fees (fee_id, student_id, total_amount, paid_amount, due_date, status)\nVALUES (${nextId}, ${sid}, ${total}, ${paid}, '${due}', '${status}');`;
            }
        }

        el("live-sql-preview").textContent = sql;
        state.lastGeneratedSql = sql;

        // Enable buttons
        el("admin-sql-send-btn").removeAttribute("disabled");
        el("admin-sql-execute-btn").removeAttribute("disabled");
    }

    // Auto-grade calculation helper
    function calculateGrade(marks) {
        if (isNaN(marks)) return 'F';
        if (marks >= 90) return 'A+';
        if (marks >= 80) return 'A';
        if (marks >= 70) return 'B';
        if (marks >= 60) return 'C';
        if (marks >= 50) return 'D';
        return 'F';
    }

    // Student profile page loader
    function loadStudentProfileDashboard(studentId) {
        if (!studentId) return;

        try {
            // SQL Trace Logs
            let queryLogs = [];

            // 1. Query Profile details
            const sqlProfile = `SELECT * FROM Student WHERE student_id = ${studentId};`;
            queryLogs.push(`-- Profile Data:\n${sqlProfile}`);
            const profile = alasql(sqlProfile);

            if (profile.length === 0) {
                showToast("Student profile not found!", "danger");
                return;
            }

            const pData = profile[0];
            el("student-profile-name").textContent = pData.name;
            el("student-profile-id-tag").textContent = `Student ID: ${pData.student_id}`;
            el("student-profile-avatar-char").textContent = pData.name.charAt(0);
            el("student-profile-dob").textContent = pData.dob;
            el("student-profile-gender").textContent = pData.gender;
            el("student-profile-phone").textContent = pData.phone;
            el("student-profile-address").textContent = pData.address;

            // 2. Query Academic Average & Sheet details
            const sqlMarks = `SELECT * FROM Marks WHERE student_id = ${studentId};`;
            queryLogs.push(`\n-- Marks Sheet Info:\n${sqlMarks}`);
            const marksList = alasql(sqlMarks);

            const sqlGpa = `SELECT AVG(marks) AS avg_marks FROM Marks WHERE student_id = ${studentId};`;
            queryLogs.push(`\n-- GPA Calculation:\n${sqlGpa}`);
            const gpaRes = alasql(sqlGpa);
            
            const rawAvg = gpaRes[0]?.avg_marks || 0;
            el("student-gpa-val").textContent = rawAvg.toFixed(1);
            
            // Build academics report card table
            const tbody = el("student-academics-table").querySelector("tbody");
            tbody.innerHTML = '';

            if (marksList.length === 0) {
                tbody.innerHTML = `<tr><td colspan="4" class="text-center text-secondary">No academic grades found for this student.</td></tr>`;
            } else {
                marksList.forEach(m => {
                    const tr = document.createElement("tr");
                    const passFail = m.marks >= 50 ? 'text-success' : 'text-danger';
                    const performanceStr = m.marks >= 90 ? 'Outstanding' : m.marks >= 80 ? 'Excellent' : m.marks >= 70 ? 'Good' : m.marks >= 50 ? 'Average' : 'Fail';

                    tr.innerHTML = `
                        <td><strong>${m.subject}</strong></td>
                        <td><span class="${passFail} font-bold">${m.marks} / 100</span></td>
                        <td><span class="card-badge ${m.marks >= 50 ? 'bg-success-soft' : 'bg-danger-soft'}">${m.grade}</span></td>
                        <td><span class="text-secondary">${performanceStr}</span></td>
                    `;
                    tbody.appendChild(tr);
                });
            }

            // 3. Attendance Gauge calculation
            const sqlAtt = `
                SELECT status, COUNT(*) AS cnt 
                FROM Attendance 
                WHERE student_id = ${studentId} 
                GROUP BY status;
            `;
            queryLogs.push(`\n-- Attendance Breakdown:\n${sqlAtt}`);
            const attList = alasql(sqlAtt);

            let present = 0;
            let total = 0;
            attList.forEach(a => {
                total += a.cnt;
                if (a.status === 'Present') present = a.cnt;
            });

            const attPct = total > 0 ? Math.round((present / total) * 100) : 0;
            
            // Render SVG Progress Ring
            const progressRing = el("student-attendance-progress");
            // Circumference of diameter 36 circle with radius 15.9155 is ~100
            progressRing.setAttribute("stroke-dasharray", `${attPct}, 100`);
            el("student-attendance-pct").textContent = `${attPct}%`;
            el("student-attendance-classes-count").textContent = `${present} of ${total} classes logged`;

            // Style progress ring color based on percentage
            if (attPct >= 85) progressRing.style.stroke = "var(--success)";
            else if (attPct >= 75) progressRing.style.stroke = "var(--primary)";
            else if (attPct >= 50) progressRing.style.stroke = "var(--warning)";
            else progressRing.style.stroke = "var(--danger)";

            // 4. Financial Records Info
            const sqlFee = `SELECT * FROM Fees WHERE student_id = ${studentId};`;
            queryLogs.push(`\n-- Finance Ledger:\n${sqlFee}`);
            const feeList = alasql(sqlFee);

            const badgeContainer = el("student-fee-badge-container");
            const progressBar = el("student-fee-progress-bar");
            
            if (feeList.length === 0) {
                badgeContainer.innerHTML = `<span class="badge bg-danger-soft">UNREGISTERED</span>`;
                el("student-fee-total-lbl").textContent = "$0.00";
                el("student-fee-due-lbl").textContent = "$0.00";
                progressBar.style.width = "0%";
            } else {
                const f = feeList[0];
                let badgeClass = "bg-danger-soft text-danger";
                if (f.status === 'Paid') badgeClass = "bg-success-soft text-success";
                if (f.status === 'Partial') badgeClass = "bg-warning-soft text-warning";

                badgeContainer.innerHTML = `<span class="card-badge ${badgeClass}">${f.status.toUpperCase()}</span>`;
                el("student-fee-total-lbl").textContent = `$${f.total_amount.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
                
                const dues = f.total_amount - f.paid_amount;
                el("student-fee-due-lbl").textContent = `$${dues.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
                
                const paidPct = f.total_amount > 0 ? Math.round((f.paid_amount / f.total_amount) * 100) : 0;
                progressBar.style.width = `${paidPct}%`;
            }

            // Print raw Trace Queries
            el("student-profile-sql-logs").textContent = queryLogs.join("\n");

            // Hide empty state, show dashboard
            el("student-portal-empty-state").classList.add("hidden");
            el("student-details-dashboard").classList.remove("hidden");
            
            showToast("Student profile report generated!", "info");

        } catch (e) {
            console.error("Failed to load student dashboard", e);
            showToast("Error retrieving student report: " + e.message, "danger");
        }
    }

    // Exporter: Generate MySQL Workbench Compatible .sql dump script
    function generateDatabaseDump() {
        try {
            let sqlDump = [];
            sqlDump.push("-- ==========================================================================");
            sqlDump.push(`-- Apex Academy SDMS - Full SQL Export`);
            sqlDump.push(`-- Generated: ${new Date().toLocaleString()}`);
            sqlDump.push("-- ==========================================================================\n");
            
            sqlDump.push("CREATE DATABASE IF NOT EXISTS sdms;");
            sqlDump.push("USE sdms;\n");

            const tables = ['Course', 'Student', 'Marks', 'Attendance', 'Fees'];

            tables.forEach(tbl => {
                // Generate Drop
                sqlDump.push(`DROP TABLE IF EXISTS \`${tbl}\`;`);

                // Generate Create Table representation
                let createStmt = '';
                if (tbl === 'Course') {
                    createStmt = "CREATE TABLE `Course` (\n  `course_id` INT PRIMARY KEY,\n  `course_name` VARCHAR(50),\n  `duration` VARCHAR(20)\n);";
                } else if (tbl === 'Student') {
                    createStmt = "CREATE TABLE `Student` (\n  `student_id` INT PRIMARY KEY,\n  `name` VARCHAR(50),\n  `gender` VARCHAR(10),\n  `dob` DATE,\n  `phone` VARCHAR(15),\n  `address` VARCHAR(100)\n);";
                } else if (tbl === 'Marks') {
                    createStmt = "CREATE TABLE `Marks` (\n  `mark_id` INT PRIMARY KEY,\n  `student_id` INT,\n  `subject` VARCHAR(50),\n  `marks` INT,\n  `grade` VARCHAR(5),\n  FOREIGN KEY (`student_id`) REFERENCES `Student`(`student_id`)\n);";
                } else if (tbl === 'Attendance') {
                    createStmt = "CREATE TABLE `Attendance` (\n  `attendance_id` INT PRIMARY KEY,\n  `student_id` INT,\n  `date` DATE,\n  `status` VARCHAR(10),\n  FOREIGN KEY (`student_id`) REFERENCES `Student`(`student_id`)\n);";
                } else if (tbl === 'Fees') {
                    createStmt = "CREATE TABLE `Fees` (\n  `fee_id` INT PRIMARY KEY,\n  `student_id` INT,\n  `total_amount` DECIMAL(10,2),\n  `paid_amount` DECIMAL(10,2),\n  `due_date` DATE,\n  `status` VARCHAR(15),\n  FOREIGN KEY (`student_id`) REFERENCES `Student`(`student_id`)\n);";
                }
                sqlDump.push(createStmt + "\n");

                // Get row data
                const rows = alasql(`SELECT * FROM ${tbl}`);
                if (rows.length > 0) {
                    rows.forEach(r => {
                        const cols = Object.keys(r).map(k => `\`${k}\``).join(', ');
                        const vals = Object.values(r).map(val => {
                            if (val === null || val === undefined) return 'NULL';
                            if (typeof val === 'number') return val;
                            return `'${val.toString().replace(/'/g, "''")}'`;
                        }).join(', ');
                        
                        sqlDump.push(`INSERT INTO \`${tbl}\` (${cols}) VALUES (${vals});`);
                    });
                    sqlDump.push("");
                }
            });

            const fullDumpStr = sqlDump.join('\n');
            downloadFile(fullDumpStr, "sdms_database_dump.sql", "text/sql");
            showToast("SQL Schema and Seed Dump generated!", "success");

        } catch (e) {
            console.error("Database backup write failed", e);
            showToast("Failed to compile SQL backup script: " + e.message, "danger");
        }
    }

    // Interactive ER Schema Diagram hover effects and triggers
    function bindSchemaViewerRelations() {
        const columns = document.querySelectorAll(".schema-column");
        
        columns.forEach(col => {
            col.addEventListener("mouseenter", () => {
                const ref = col.getAttribute("data-ref");
                const colName = col.getAttribute("data-column");
                const parentCard = col.closest(".schema-table-card");
                const tblName = parentCard.getAttribute("data-table");

                // Highlight active column
                col.classList.add("active-rel");

                // 1. If it's a Foreign Key pointing elsewhere
                if (ref) {
                    const [targetTbl, targetCol] = ref.split(".");
                    const targetCard = el(`schema-tbl-${targetTbl.toLowerCase()}`);
                    if (targetCard) {
                        targetCard.classList.add("glowing-border");
                        const matchingCol = targetCard.querySelector(`[data-column="${targetCol}"]`);
                        if (matchingCol) {
                            matchingCol.classList.add("active-rel");
                        }
                    }
                }
                
                // 2. If other tables point to this Primary Key column
                if (colName === 'student_id' && tblName === 'Student') {
                    // Highlight matching FKs in Marks, Attendance, Fees
                    const fks = document.querySelectorAll(`[data-column="student_id"]`);
                    fks.forEach(fk => {
                        const card = fk.closest(".schema-table-card");
                        if (card && card !== parentCard) {
                            card.classList.add("glowing-border");
                            fk.classList.add("active-rel");
                        }
                    });
                }
            });

            col.addEventListener("mouseleave", () => {
                // Clear all active highlights
                document.querySelectorAll(".schema-column").forEach(c => c.classList.remove("active-rel"));
                document.querySelectorAll(".schema-table-card").forEach(c => c.classList.remove("glowing-border"));
            });
        });
    }

    // Set up Keyboard and UI DOM event bindings
    function bindDomEvents() {
        // Tab Navigation Menu binds
        document.querySelectorAll(".nav-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const tab = btn.getAttribute("data-tab");
                navigateToTab(tab);
            });
        });

        // Reset database button
        el("reset-db-btn").addEventListener("click", () => {
            if (confirm("Are you sure you want to drop and re-initialize the database? All custom modifications will be lost.")) {
                initDatabase();
            }
        });

        // Export full SQL backup dump
        el("export-db-btn").addEventListener("click", generateDatabaseDump);

        // SQL Workspace Actions
        el("sql-run-btn").addEventListener("click", () => {
            const query = el("sql-query-input").value;
            executeSqlQuery(query);
        });

        el("sql-clear-btn").addEventListener("click", () => {
            el("sql-query-input").value = '';
            el("sql-query-input").focus();
        });

        el("sql-format-btn").addEventListener("click", () => {
            const query = el("sql-query-input").value;
            // Basic SQL formatter spacer logic
            const formatted = query
                .replace(/\s+/g, ' ')
                .replace(/\s*(FROM|JOIN|WHERE|GROUP BY|ORDER BY|SET|VALUES|LIMIT)\s*/gi, '\n$1 ')
                .replace(/\s*(INSERT INTO|CREATE TABLE|UPDATE|DELETE FROM)\s*/gi, '\n\n$1 ')
                .trim();
            el("sql-query-input").value = formatted;
        });

        // Editor Shortcut (Ctrl + Enter)
        el("sql-query-input").addEventListener("keydown", (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                executeSqlQuery(el("sql-query-input").value);
            }
        });

        // Query Book sample selection listeners
        document.querySelectorAll(".query-bank-item").forEach(item => {
            item.addEventListener("click", () => {
                const qText = item.getAttribute("data-query");
                el("sql-query-input").value = qText;
                navigateToTab("sql-workspace");
                executeSqlQuery(qText);
            });
        });

        // Admin sub-tabs toggle (forms list)
        document.querySelectorAll(".sub-tab-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll(".sub-tab-btn").forEach(b => b.classList.remove("active"));
                document.querySelectorAll(".admin-form").forEach(f => f.classList.remove("active-form"));

                btn.classList.add("active");
                const formId = `form-${btn.getAttribute("data-form").split('-')[0]}`;
                const formEl = el(formId);
                if (formEl) {
                    formEl.classList.add("active-form");
                }
                
                state.activeFormType = btn.getAttribute("data-form");
                updateLiveSqlPreview();
            });
        });

        // Admin inputs binding change to SQL Preview box
        const formInputSelectors = [
            "#admin-std-id", "#admin-std-name", "#admin-std-gender", "#admin-std-dob", "#admin-std-phone", "#admin-std-address",
            "#admin-mark-student", "#admin-mark-subject", "#admin-mark-value",
            "#admin-att-student", "#admin-att-date", 'input[name="admin-att-status"]',
            "#admin-fee-student", "#admin-fee-total", "#admin-fee-paid", "#admin-fee-due"
        ];

        formInputSelectors.forEach(selector => {
            if (selector.startsWith('input[name')) {
                // Radio buttons event delegation
                document.addEventListener("change", (e) => {
                    if (e.target && e.target.name === 'admin-att-status') {
                        updateLiveSqlPreview();
                    }
                });
            } else {
                const elInput = document.querySelector(selector);
                if (elInput) {
                    elInput.addEventListener("input", updateLiveSqlPreview);
                    elInput.addEventListener("change", updateLiveSqlPreview);
                }
            }
        });

        // Admin auto-grade trigger on marks score inputs
        el("admin-mark-value").addEventListener("input", (e) => {
            const val = parseInt(e.target.value);
            el("admin-mark-grade").value = calculateGrade(val);
        });

        // Admin SQL execute button listener
        el("admin-sql-execute-btn").addEventListener("click", () => {
            if (state.lastGeneratedSql) {
                executeSqlQuery(state.lastGeneratedSql);
                // Clear forms on success
                const activeForm = document.querySelector(".admin-form.active-form");
                if (activeForm) activeForm.reset();
                el("admin-mark-grade").value = 'A';
                
                // Re-seed inputs drop downs
                populateFormDropdowns();
                updateLiveSqlPreview();
            }
        });

        // Admin Send to Workspace Button
        el("admin-sql-send-btn").addEventListener("click", () => {
            if (state.lastGeneratedSql) {
                el("sql-query-input").value = state.lastGeneratedSql;
                navigateToTab("sql-workspace");
                showToast("SQL query copied to editor!", "info");
            }
        });

        // Admin DELETE student record action helper
        el("admin-std-delete-btn").addEventListener("click", () => {
            const sid = el("admin-std-id").value;
            if (!sid) {
                showToast("Please enter a Student ID to delete a record.", "warning");
                return;
            }

            const confirmCheck = confirm(`CAUTION: Deleting Student ${sid} will also remove all their associated marks transcripts, attendance logs, and fee registers. Proceed?`);
            if (confirmCheck) {
                const deleteSql = `-- CASCADE DELETE student and subrecords\nDELETE FROM Attendance WHERE student_id = ${sid};\nDELETE FROM Marks WHERE student_id = ${sid};\nDELETE FROM Fees WHERE student_id = ${sid};\nDELETE FROM Student WHERE student_id = ${sid};`;
                
                // Run cascading delete statements
                try {
                    alasql(`DELETE FROM Attendance WHERE student_id = ${sid}`);
                    alasql(`DELETE FROM Marks WHERE student_id = ${sid}`);
                    alasql(`DELETE FROM Fees WHERE student_id = ${sid}`);
                    const rowsDeleted = alasql(`DELETE FROM Student WHERE student_id = ${sid}`);

                    logSystemSql("SQL DELETE", `DELETE Student ID ${sid} cascade complete.`);
                    showToast(`Student record ${sid} and cascading logs deleted!`, "success");
                    
                    // Reset forms
                    el("form-student").reset();
                    updateGlobalKpis();
                    loadDashboardQueries();
                    populateFormDropdowns();
                    updateLiveSqlPreview();

                } catch (err) {
                    showToast("Failed to delete record: " + err.message, "danger");
                }
            }
        });

        // Student portal view action trigger
        el("student-portal-view-btn").addEventListener("click", () => {
            const sid = el("student-portal-search-select").value;
            if (!sid) {
                showToast("Please choose a student profile to load.", "warning");
                return;
            }
            loadStudentProfileDashboard(parseInt(sid));
        });

        // Export Result elements
        el("export-csv-btn").addEventListener("click", exportToCsv);
        el("export-json-btn").addEventListener("click", exportToJson);

        // Quick action: course report calculations
        el("qa-run-averages").addEventListener("click", () => {
            const query = `SELECT subject, AVG(marks) as average_marks, COUNT(*) as student_count\nFROM Marks\nGROUP BY subject\nORDER BY average_marks DESC;`;
            el("sql-query-input").value = query;
            navigateToTab("sql-workspace");
            executeSqlQuery(query);
        });
    }

    // Window global app context exposes for dynamic inline event handlers in HTML
    window.app = {
        navigateToTab: navigateToTab
    };

    // On Load Initialization Entry Point
    window.addEventListener("DOMContentLoaded", () => {
        // Initialize DB tables and load mock entries
        initDatabase();
        
        // Add events
        bindDomEvents();

        // Bind interactive ER diagram columns
        bindSchemaViewerRelations();
        
        // Initial set navigation default view
        navigateToTab("dashboard");
    });

})();
