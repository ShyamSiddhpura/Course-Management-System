// Data Architecture corresponding to Java models
const SURNAMES = ["Patel", "Shah", "Vashi", "Mewada", "Gajiwala", "Desai", "Mehta", "Parekh"];
const FIRST_NAMES = ["Aarav", "Diya", "Rohan", "Maya", "Karan", "Priya", "Rahul", "Neha", "Amit", "Kavya"];
const CATEGORIES = ["General", "SEBC", "SC", "ST"];

const COURSES = [
    { name: "Engineering Mathematics – I", diff: "MEDIUM", capacity: 60, desc: "Foundational calculus, linear algebra, and differential equations essential for all engineering problem-solving." },
    { name: "Engineering Mathematics – II", diff: "HARD", capacity: 50, desc: "Advanced vector calculus, complex variables, and partial differential equations. Requires strong Math I base." },
    { name: "Engineering Physics", diff: "MEDIUM", capacity: 60, desc: "Core physical principles covering mechanics, wave optics, electromagnetism, and quantum physics basics." },
    { name: "Engineering Chemistry", diff: "MEDIUM", capacity: 60, desc: "Study of materials, water chemistry, polymers, and corrosion necessary for industrial applications." },
    { name: "Programming in C", diff: "MEDIUM", capacity: 60, desc: "Introduction to procedural programming, data types, control structures, and memory management via pointers." },
    { name: "Object Oriented Programming (Java)", diff: "MEDIUM", capacity: 60, desc: "Deep dive into OOP concepts: classes, inheritance, polymorphism, and exception handling using Java." },
    { name: "Data Structures", diff: "MEDIUM", capacity: 60, desc: "Analysis and implementation of core structures: arrays, linked lists, trees, and graphs for efficient computing." },
    { name: "Database Management System", diff: "MEDIUM", capacity: 60, desc: "Relational database design, SQL querying, normalization, and ACID properties for transaction management." },
    { name: "Operating Systems", diff: "MEDIUM", capacity: 60, desc: "Core OS principles: process scheduling, memory management (paging/segmentation), and file systems." },
    { name: "Computer Networks", diff: "MEDIUM", capacity: 60, desc: "Study of OSI/TCP-IP models, routing algorithms, transport protocols, and local area network architectures." },
    { name: "Digital Electronics", diff: "MEDIUM", capacity: 60, desc: "Logic gates, boolean algebra, multiplexers, flip-flops, and sequential circuit design basics." },
    { name: "Basic Electrical Engineering", diff: "MEDIUM", capacity: 60, desc: "Fundamental AC/DC circuits, transformers, and basic electrical machines." },
    { name: "Engineering Mechanics", diff: "HARD", capacity: 50, desc: "Rigorous study of statics and dynamics of rigid bodies. High failure rate due to complex vector math." },
    { name: "Thermodynamics", diff: "HARD", capacity: 50, desc: "Advanced laws of thermodynamics, entropy, and heat engine cycles. Requires flawless mathematical foundation." },
    { name: "Fluid Mechanics", diff: "HARD", capacity: 50, desc: "Complex study of fluid statics, kinematics, and dynamics, including Bernoulli's equation and viscous flow." },
    { name: "Strength of Materials", diff: "HARD", capacity: 50, desc: "Analysis of stress, strain, bending moments, and torsion in structural members. Highly analytical." },
    { name: "Software Engineering", diff: "MEDIUM", capacity: 60, desc: "SDLC methodologies, requirement analysis, agile practices, and software testing principles." },
    { name: "Web Development", diff: "EASY", capacity: 60, desc: "Introductory course to HTML5, CSS3 styling, and client-side scripting with fundamental JavaScript." },
    { name: "Environmental Studies", diff: "EASY", capacity: 60, desc: "Overview of ecology, pollution control, sustainable development, and environmental legislation." },
    { name: "Engineering Graphics & Design", diff: "EASY", capacity: 60, desc: "Fundamental CAD drafting, orthographic projections, and isometric views using standard drafting tools." }
];

let students = [];
let selectedStudent = null;

// Initialization
document.addEventListener("DOMContentLoaded", () => {
    generateData();
});

// MockDataGenerator Concept
function generateData() {
    students = [];
    const NUM_STUDENTS = 60; // Increased to 60 so courses with 60 capacity can have 5-10 vacancies
    for (let i = 1; i <= NUM_STUDENTS; i++) {
        const fname = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
        const lname = SURNAMES[Math.floor(Math.random() * SURNAMES.length)];
        const attendanceRaw = 30.0 + (Math.random() * 65.0); // Adjusted to allow some < 40%
        
        const student = {
            id: i,
            name: `${fname} ${lname}`,
            rollNo: `CKP-26-${String(i).padStart(3, '0')}`,
            enrollmentNo: 202603100000 + i,
            category: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
            attendance: Math.round(attendanceRaw * 10) / 10,
            marks: {},
            get avgMarks() {
                const enrolled = Object.values(this.marks).filter(val => val > 0);
                const total = enrolled.reduce((sum, val) => sum + val, 0);
                return enrolled.length === 0 ? 0 : Math.round((total / enrolled.length) * 100) / 100;
            }
        };
        
        students.push(student);
    }

    // Generate marks per course to guarantee 5-10 vacancies
    COURSES.forEach(course => {
        const targetEnrollment = course.capacity - (Math.floor(Math.random() * 6) + 5); // Capacity minus 5 to 10
        
        // Shuffle students indices
        let indices = Array.from({length: students.length}, (_, k) => k);
        for (let i = indices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        
        for (let i = 0; i < students.length; i++) {
            const student = students[indices[i]];
            if (i < targetEnrollment) {
                // Ensure a more realistic passing curve (most > 40)
                let baseMark = Math.floor(student.attendance - 10) + Math.floor(Math.random() * 30);
                if (course.diff === "HARD") baseMark -= 15;
                if (baseMark < 40 && Math.random() > 0.15) { // Only ~15% fail organically
                    baseMark = 45 + Math.floor(Math.random() * 20); 
                }
                if (baseMark > 100) baseMark = 100;
                student.marks[course.name] = baseMark;
            } else {
                student.marks[course.name] = 0; // Not enrolled
            }
        }
    });
}

// Controller Logic: Login
function toggleLoginMode() {
    const isAdmin = document.querySelector('input[name="loginMode"]:checked').value === "admin";
    const box = document.getElementById("admin-credentials");
    const btn = document.getElementById("login-btn");
    
    if (isAdmin) {
        box.classList.remove("hidden");
        document.body.classList.add("special-axis");
        btn.innerText = "Enter Special Axis";
        btn.classList.add("btn-accent");
        btn.classList.remove("btn-primary");
        // small delay for css transition to trigger
        setTimeout(() => box.classList.add("show"), 10);
    } else {
        box.classList.remove("show");
        document.body.classList.remove("special-axis");
        btn.innerText = "Enter as Guest";
        btn.classList.add("btn-primary");
        btn.classList.remove("btn-accent");
        setTimeout(() => box.classList.add("hidden"), 400); // match transition exact
    }
}

function handleLogin() {
    const errorLbl = document.getElementById("login-error");
    errorLbl.innerText = "";
    
    const isAdmin = document.querySelector('input[name="loginMode"]:checked').value === "admin";
    
    if (isAdmin) {
        const user = document.getElementById("username").value;
        const pass = document.getElementById("password").value;
        
        if (user === "Admin_Dev" && pass === "1234") {
            enterDashboard();
        } else {
            errorLbl.innerText = "Invalid Master Programmer credentials!";
        }
    } else {
        // Guest mode - skip login check entirely
        enterDashboard();
    }
}

function enterDashboard() {
    // Fade Transition
    document.getElementById("login-view").style.opacity = "0";
    setTimeout(() => {
        document.getElementById("login-view").classList.remove("active");
        document.getElementById("login-view").classList.add("hidden");
        
        const adminView = document.getElementById("admin-view");
        adminView.classList.remove("hidden");
        adminView.classList.add("active");
        document.body.style.background = "#fff"; // change bg for dashboard
        adminView.style.opacity = "1";
        
        // Hide sensitive features in guest mode
        const isAdmin = document.querySelector('input[name="loginMode"]:checked').value === "admin";
        if(!isAdmin) {
            document.querySelector('.accent-text').style.display = 'none'; // generator settings
            Array.from(document.querySelectorAll('.btn-accent')).forEach(b => b.style.display = 'none'); // add student
            Array.from(document.querySelectorAll('.btn-primary')).forEach(b => {
                if(b.innerText === "Enroll in Course") b.style.display = 'none';
            });
            const inst = document.querySelector('.instruction-text');
            if(inst) inst.innerText = "(Guest Mode: Read-Only Access)";
        } else {
            document.querySelector('.accent-text').style.display = 'block';
            Array.from(document.querySelectorAll('.btn-accent')).forEach(b => b.style.display = 'inline-block');
            Array.from(document.querySelectorAll('.btn-primary')).forEach(b => {
                if(b.innerText === "Enroll in Course") b.style.display = 'inline-block';
            });
            const inst = document.querySelector('.instruction-text');
            if(inst) inst.innerText = "(Select a student to manage)";
        }
        
        // Initial setup for the dashboard so it's not empty!
        renderTable();
        renderCatalog();
        
        // Render stats when logging in
        renderStats();
    }, 300);
}

function logout() {
    document.getElementById("admin-view").style.opacity = "0";
    setTimeout(() => {
        document.getElementById("admin-view").classList.remove("active");
        document.getElementById("admin-view").classList.add("hidden");
        
        const loginView = document.getElementById("login-view");
        loginView.classList.remove("hidden");
        loginView.classList.add("active");
        document.body.style.background = ""; // reset to grad
        loginView.style.opacity = "1";
        
        // Reset inputs
        document.getElementById("username").value = "";
        document.getElementById("password").value = "";
    }, 300);
}

// Controller Logic: Dashboard
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("collapsed");
}

function renderTable() {
    const tbody = document.getElementById("student-tbody");
    if(!tbody) return;
    tbody.innerHTML = "";
    
    students.forEach((s) => {
        const tr = document.createElement("tr");
        if (selectedStudent && selectedStudent.id === s.id) tr.classList.add("selected");
        
        tr.onclick = () => {
            selectedStudent = s;
            renderTable(); // re-render to update selected state
        };
        
        tr.innerHTML = `
            <td>${s.enrollmentNo}</td>
            <td>${s.rollNo}</td>
            <td>${s.name}</td>
            <td>${s.category}</td>
            <td style="color: ${s.attendance < 50 ? 'var(--developer-red)' : 'inherit'};">${s.attendance}%</td>
            <td>${s.avgMarks}%</td>
        `;
        tbody.appendChild(tr);
    });
}

function renderCatalog() {
    const grid = document.getElementById("course-grid");
    if(!grid) return;
    grid.innerHTML = "";
    
    COURSES.forEach(c => {
        let badgeClass = "badge-medium";
        let borderClass = "";
        let ruleText = "Standard Enrollment Criteria.";
        let ruleClass = "";
        
        if (c.diff === "HARD") {
            badgeClass = "badge-hard";
            borderClass = "border-hard";
            ruleText = "Note: High Difficulty. Attendance > 75% and Avg Marks > 65% Mandatory.";
            ruleClass = "rule-hard";
        } else if (c.diff === "EASY") {
            badgeClass = "badge-easy";
            borderClass = "border-easy";
        }
        
        // Mocking enrolled count
        const enrolledCount = students.filter(s => s.marks[c.name] > 0).length;
        const vacancies = Math.max(0, c.capacity - enrolledCount);
        
        let vacancyStyle = vacancies < 5 ? 'color: var(--developer-red);' : 'color: #2ecc71;';
        
        const cardHtml = `
            <div class="course-card premium-shadow ${borderClass} fade-in">
                <div style="display: flex; justify-content: space-between; align-items:flex-start;">
                    <div class="course-card-title">${c.name}</div>
                    <span class="badge ${badgeClass}">${c.diff}</span>
                </div>
                <div class="course-rules ${ruleClass}">
                    ${ruleText}
                </div>
                <div style="margin-top: auto; display:flex; justify-content: space-between; align-items: flex-end;">
                    <p style="color: var(--primary-navy); font-size: 14px; font-weight: 600;">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 5px;">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                        Enrolled: ${enrolledCount}/${c.capacity}
                    </p>
                    <p style="font-size: 13px; font-weight: 700; ${vacancyStyle}">
                        ${vacancies} Vacancies
                    </p>
                </div>
                <div style="margin-top: 15px;">
                    <button class="btn btn-primary w-100" style="padding: 10px;" onclick="viewCourseDetails('${c.name}')">View Course Info</button>
                </div>
            </div>
        `;
        
        grid.innerHTML += cardHtml;
    });
}

function viewCourseDetails(courseName) {
    const course = COURSES.find(c => c.name === courseName);
    if(!course) return;
    
    document.getElementById("course-modal-title").innerText = course.name;

    const enrolledCount = students.filter(s => s.marks[course.name] > 0).length;
    const vacancies = Math.max(0, course.capacity - enrolledCount);
    
    const html = `
        <div style="margin-bottom: 20px;">
            <span class="badge ${course.diff === 'HARD' ? 'badge-hard' : course.diff === 'EASY' ? 'badge-easy' : 'badge-medium'}">${course.diff} DIFFICULTY</span>
        </div>
        <p style="color: #444; line-height: 1.6; margin-bottom: 20px;">${course.desc}</p>
        
        <div style="background: rgba(241, 245, 249, 0.6); padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0;">
            <h4 style="color: var(--primary-navy); margin-bottom: 15px;">Live Enrollment Stats:</h4>
            
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span><strong>Total Enrolled:</strong> ${enrolledCount} / ${course.capacity}</span>
                <span class="badge ${vacancies > 0 ? 'badge-easy' : 'badge-hard'}">${vacancies} Seats Left</span>
            </div>
            
            <div class="stat-bar-bg" style="margin-bottom: 15px;"><div class="stat-bar-fill" style="width: ${(enrolledCount/course.capacity)*100}%; background: var(--primary-navy);"></div></div>
            
            <li style="margin-bottom: 5px; list-style-type: none;"><strong>Average Mark:</strong> ${calculateCourseAverage(courseName)}%</li>
        </div>
    `;
    
    document.getElementById("course-modal-body").innerHTML = html;
    document.getElementById("course-modal").classList.remove("hidden");
}

function calculateCourseAverage(courseName) {
    const validMarks = students.map(s => s.marks[courseName]).filter(m => m !== undefined && m > 0);
    if(validMarks.length === 0) return 0;
    const sum = validMarks.reduce((a, b) => a + b, 0);
    return Math.round(sum / validMarks.length);
}

function closeCourseModal() {
    document.getElementById("course-modal").classList.add("hidden");
}

// Tab Switching
function switchTab(tabId) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(el => {
        el.classList.remove('active');
        el.classList.add('hidden');
    });
    
    // Deactivate all nav buttons
    document.querySelectorAll('.sidebar-btn').forEach(btn => btn.classList.remove('active'));
    
    // Show selected tab
    document.getElementById('tab-' + tabId).classList.remove('hidden');
    document.getElementById('tab-' + tabId).classList.add('active');
    
    // Activate clicked button
    document.getElementById('btn-nav-' + tabId).classList.add('active');
    
    // Update title
    const titles = {
        'directory': 'Student Directory',
        'catalog': 'Course Catalog',
        'rules': 'Enrollment Rules'
    };
    document.getElementById('main-title').innerText = titles[tabId];
    
    if(tabId === 'rules') {
        renderStats();
    }
}

function renderStats() {
    // 1. Attendance Distribution
    let high = 0, mid = 0, low = 0;
    students.forEach(s => {
        if(s.attendance >= 85) high++;
        else if(s.attendance >= 75) mid++;
        else low++;
    });
    const t = students.length;
    setTimeout(() => {
        document.getElementById('stat-att-high').style.width = `${(high/t)*100}%`;
        document.getElementById('stat-att-mid').style.width = `${(mid/t)*100}%`;
        document.getElementById('stat-att-low').style.width = `${(low/t)*100}%`;
    }, 100);

    // 2. Category Donut Chart
    const cats = { "General": 0, "SEBC": 0, "SC": 0, "ST": 0};
    students.forEach(s => cats[s.category]++);
    
    // Build CSS conic-gradient dynamically
    let grad = [];
    let curPercent = 0;
    const colors = {"General": "#002147", "SEBC": "#F37021", "SC": "#2ecc71", "ST": "#e74c3c"};
    
    let legHtml = "";
    Object.keys(cats).forEach(k => {
        let p = (cats[k]/t) * 100;
        grad.push(`${colors[k]} ${curPercent}% ${curPercent + p}%`);
        curPercent += p;
        legHtml += `
            <div style="display:flex; align-items:center; gap:5px;">
                <div style="width:10px; height:10px; background:${colors[k]}; border-radius:2px;"></div>
                ${k} (${Math.round(p)}%)
            </div>
        `;
    });
    
    document.getElementById('category-stats-container').style.background = `conic-gradient(${grad.join(', ')})`;
    document.getElementById('category-legend').innerHTML = legHtml;

    // 3. Top Courses Popularity
    const courseStats = COURSES.map(c => {
        const enr = students.filter(s => s.marks[c.name] > 0).length;
        return { name: c.name, enrolled: enr, max: c.capacity };
    }).sort((a,b) => b.enrolled - a.enrolled).slice(0, 3);

    let tcHtml = "";
    courseStats.forEach((c, idx) => {
        tcHtml += `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-weight:600; color:var(--primary-navy); text-overflow: ellipsis; white-space: nowrap; overflow: hidden; max-width: 150px;" title="${c.name}">#${idx+1} ${c.name}</span>
                <span class="badge badge-medium">${c.enrolled}/${c.max}</span>
            </div>
            <div class="stat-bar-bg"><div class="stat-bar-fill" style="width: ${(c.enrolled/c.max)*100}%; background: var(--accent-orange);"></div></div>
        `;
    });
    document.getElementById('top-courses-stats').innerHTML = tcHtml;

    // 4. Grade Distribution
    let dist = 0, first = 0, pass = 0;
    students.forEach(s => {
        if(s.avgMarks >= 75) dist++;
        else if(s.avgMarks >= 60) first++;
        else pass++;
    });
    setTimeout(() => {
        document.getElementById('stat-grade-high').style.width = `${(dist/t)*100}%`;
        document.getElementById('stat-grade-mid').style.width = `${(first/t)*100}%`;
        document.getElementById('stat-grade-low').style.width = `${(pass/t)*100}%`;
    }, 100);

    // 5 & 6. Course Performance (Average Marks of Enrolled Students)
    const courseAverages = COURSES.map(c => {
        const enrolled = students.filter(s => s.marks[c.name] > 0);
        if(enrolled.length === 0) return { name: c.name, avg: 0 };
        const total = enrolled.reduce((sum, s) => sum + s.marks[c.name], 0);
        return { name: c.name, avg: total / enrolled.length };
    }).filter(c => c.avg > 0).sort((a,b) => b.avg - a.avg);

    if (courseAverages.length > 0) {
        const best = courseAverages[0];
        const worst = courseAverages[courseAverages.length - 1];
        
        document.getElementById("best-course-name").innerText = best.name;
        document.getElementById("best-course-avg").innerText = `${Math.round(best.avg)}%`;
        
        document.getElementById("worst-course-name").innerText = worst.name;
        document.getElementById("worst-course-avg").innerText = `${Math.round(worst.avg)}%`;
    }

    // 7. College Overview Averages
    document.getElementById("stat-total-students").innerText = t;
    const totalMarks = students.reduce((sum, s) => sum + s.avgMarks, 0);
    const totalAtt = students.reduce((sum, s) => sum + s.attendance, 0);
    document.getElementById("stat-avg-marks").innerText = `${(totalMarks / t).toFixed(1)}%`;
    document.getElementById("stat-avg-att").innerText = `${(totalAtt / t).toFixed(1)}%`;

    // 8. Highest Availability Courses
    const vacancyStats = COURSES.map(c => {
        const enr = students.filter(s => s.marks[c.name] > 0).length;
        return { name: c.name, vacancies: c.capacity - enr, capacity: c.capacity };
    }).sort((a,b) => b.vacancies - a.vacancies).slice(0, 3);
    
    let vacHtml = "";
    vacancyStats.forEach((c, idx) => {
        vacHtml += `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-weight:600; color:var(--primary-navy); text-overflow: ellipsis; white-space: nowrap; overflow: hidden; max-width: 150px;" title="${c.name}">#${idx+1} ${c.name}</span>
                <span class="badge badge-easy">${c.vacancies} Left</span>
            </div>
            <div class="stat-bar-bg"><div class="stat-bar-fill" style="width: ${(c.vacancies/c.capacity)*100}%; background: #2ecc71;"></div></div>
        `;
    });
    document.getElementById('high-vacancy-stats').innerHTML = vacHtml;

    // 9. Hard Course Eligibility
    let eligible = 0;
    students.forEach(s => {
        if(s.attendance >= 75.0 && s.avgMarks >= 65.0) eligible++;
    });
    setTimeout(() => {
        document.getElementById('stat-eligible-high').style.width = `${(eligible/t)*100}%`;
        document.getElementById('stat-eligible-low').style.width = `${((t-eligible)/t)*100}%`;
    }, 100);
    document.getElementById('stat-eligible-text').innerText = `${Math.round((eligible/t)*100)}% Students Eligible`;
}

function refreshData() {
    if (confirm("This will wipe current data and generate 50 new students. Continue?")) {
        generateData();
        selectedStudent = null;
        renderTable();
    }
}

function showAddStudent() {
    document.getElementById("add-student-modal").classList.remove("hidden");
    // Generate a default ID
    document.getElementById("new-roll").value = `CKP-26-${String(students.length + 1).padStart(3, '0')}`;
    document.getElementById("new-enroll").value = 202603100000 + students.length + 1;
}

function closeAddStudentModal() {
    document.getElementById("add-student-modal").classList.add("hidden");
}

function saveNewStudent() {
    const name = document.getElementById("new-name").value;
    const roll = document.getElementById("new-roll").value;
    const enroll = parseInt(document.getElementById("new-enroll").value);
    const cat = document.getElementById("new-cat").value;
    const att = parseFloat(document.getElementById("new-att").value);
    const phy = parseInt(document.getElementById("new-phy").value) || 0;
    const chem = parseInt(document.getElementById("new-chem").value) || 0;
    const math = parseInt(document.getElementById("new-math").value) || 0;
    
    if(!name || isNaN(att)) {
        alert("Please fill in valid name and attendance.");
        return;
    }

    const newStudent = {
        id: students.length + 1,
        name: name,
        rollNo: roll,
        enrollmentNo: enroll,
        category: cat,
        attendance: Math.round(att * 10) / 10,
        marks: {},
        get avgMarks() {
            const enrolled = Object.values(this.marks).filter(val => val > 0);
            const total = enrolled.reduce((sum, val) => sum + val, 0);
            return enrolled.length === 0 ? 0 : Math.round((total / enrolled.length) * 100) / 100;
        }
    };
    
    // generate dummy 0 marks for all
    COURSES.forEach(course => { newStudent.marks[course.name] = 0; });

    // Seed the foundational courses so average isn't 0
    newStudent.marks["Engineering Physics"] = phy;
    newStudent.marks["Engineering Chemistry"] = chem;
    newStudent.marks["Engineering Mathematics – I"] = math;
    newStudent.marks["Engineering Mathematics – II"] = Math.max(0, math - 5); // Usually slightly harder

    students.push(newStudent);
    closeAddStudentModal();
    renderTable();
    // clear memory ref
    selectedStudent = null; 
    
    // flash green notification ideally, but built-in alert works for now.
    alert(`Successfully deployed student: ${name}`);
}

// Toughness Engine & Course Selection
function openEnrollmentModal() {
    if (!selectedStudent) {
        alert("Please select a student from the Directory table first!");
        return;
    }

    document.getElementById("enrollment-student-name").innerText = `Student: ${selectedStudent.name} (${selectedStudent.enrollmentNo})`;
    
    const select = document.getElementById("enrollment-course-select");
    select.innerHTML = "";
    
    // Sort courses nicely
    COURSES.forEach(c => {
        const option = document.createElement("option");
        option.value = c.name;
        // if they are already fully enrolled (mark > 0 as mock), mark it
        const hasEnrolled = selectedStudent.marks[c.name] > 0;
        option.innerText = `${c.name} [${c.diff}] ${hasEnrolled ? ' (Already Enrolled)' : ''}`;
        if(hasEnrolled) option.disabled = true;
        select.appendChild(option);
    });

    document.getElementById("enrollment-modal").classList.remove("hidden");
}

function closeEnrollmentModal() {
    document.getElementById("enrollment-modal").classList.add("hidden");
}

function proceedWithEnrollment() {
    const select = document.getElementById("enrollment-course-select");
    const selectedCourseName = select.value;
    
    if(!selectedCourseName) {
        alert("Select a valid course.");
        return;
    }

    const courseObj = COURSES.find(c => c.name === selectedCourseName);
    
    // Check Vacancy First
    const enrolledCount = students.filter(s => s.marks[courseObj.name] > 0).length;
    if (enrolledCount >= courseObj.capacity) {
        alert(`❌ Enrollment Failed! ${courseObj.name} is completely full (${courseObj.capacity}/${courseObj.capacity}).`);
        closeEnrollmentModal();
        return;
    }

    // Check Toughness Rules
    if (courseObj.diff === "HARD" && (selectedStudent.attendance < 75.0 || selectedStudent.avgMarks < 65.0)) {
        closeEnrollmentModal(); // Close the selection modal

        // Pop up the CSS restriction warning modal instead
        const msg = `Cannot enroll <strong>${selectedStudent.name}</strong> into <strong>${courseObj.name}</strong>.<br><br>
        <strong>Minimum Requirements for HARD course:</strong><br>
        - Attendance &ge; 75% (Current: ${selectedStudent.attendance}%)<br>
        - Avg Marks &ge; 65% (Current: ${selectedStudent.avgMarks}%)`;
        
        document.getElementById("warning-message").innerHTML = msg;
        document.getElementById("warning-modal").classList.remove("hidden");
    } else {
        // SUCCESS: Give them a mock base mark
        selectedStudent.marks[courseObj.name] = Math.floor(Math.random() * 40) + 40; 
        
        closeEnrollmentModal();
        renderTable(); 
        
        // Could also trigger a nice CSS alert, but native helps quick feedback here
        alert(`✅ Successfully Enrolled ${selectedStudent.name} into ${courseObj.name}! Vacancies updated automatically.`);
    }
}

function closeModal() {
    document.getElementById("warning-modal").classList.add("hidden");
}
