Role: Lead Systems Architect (JavaFX & Desktop Web Hybrid)
Goal: Develop a robust, Object-Oriented Student Course Management System (SCMS) using Java 21 and JavaFX 17+. The system must feel like a modern web application but run as a high-performance desktop client.

1. Data Model & Randomization Engine:

Student Class: Must include String name, long enrollmentNo, int rollNo, String category (General/SEBC/SC/ST), double attendance, and a LinkedHashMap<String, Integer> marks.

Data Factory: Create a MockDataGenerator class. It must generate 50+ students using Gujarati/Surat-centric surnames (Patel, Shah, Desai, Varma) to reflect C.K. Pithwala College.

Course Array: Hardcode the 20 specific courses provided (Engineering Maths I to Graphics & Design).

2. The "Special Axis" (Admin Logic):

Secret Entry: Implement a "Developer Mode" toggle on the login screen. If username == "MainProgrammer" and password == [SecureKey], bypass the standard student dashboard.

Master Control: The Admin must have CRUD (Create, Read, Update, Delete) permissions over the random data. Add a "Course Intensity" slider that updates the difficulty logic globally.

3. Enrollment & Prerequisite Logic (The "Toughness" Engine):

Define a CourseDifficulty Enum: EASY, MEDIUM, HARD.

Hard Courses: (Thermodynamics, Strength of Materials, Math II, Fluid Mechanics).

The Gatekeeper Logic: Before a student is "Enrolled" in a HARD course, the system must run a boolean check:

if (prev_sem_marks > 70 && attendance > 75%) { return Access_Granted; }

Else, trigger a JavaFX Alert with a custom CSS "Restriction" theme.

4. JavaFX Specifics:

Use SceneBuilder-compatible FXML.

Implement Property Binding so that when a student's marks are updated in the "Special Axis," the Course Management charts update in real-time

# System Requirements: CKPCET Student Management System

## Core Technical Stack
- **Language:** Java 21
- **UI Framework:** JavaFX (strictly using FXML for views and CSS for styling)
- **Pattern:** MVC (Model-View-Controller)
- **Data Persistence:** In-memory Collections with a `MockDataGenerator` class.

## The 20 Required Courses (Hardcoded Array)
1. Engineering Mathematics – I, 2. Engineering Mathematics – II, 3. Engineering Physics, 4. Engineering Chemistry, 5. Programming in C, 6. Object Oriented Programming (Java), 7. Data Structures, 8. Database Management System, 9. Operating Systems, 10. Computer Networks, 11. Digital Electronics, 12. Basic Electrical Engineering, 13. Engineering Mechanics, 14. Thermodynamics, 15. Fluid Mechanics, 16. Strength of Materials, 17. Software Engineering, 18. Web Development, 19. Environmental Studies, 20. Engineering Graphics & Design.

## Student Data Model & Randomization
- **College Context:** C.K. Pithwala College of Engineering and Technology.
- **Data Factory:** Generate 50+ random students. 
- **Fields:** Name (Gujarati/Surat surnames), Roll Number (CKP-XXX), Enrollment Number (2026XXX), Category (General, SEBC, SC, ST), Attendance (0-100%), and Marks (0-100 for all 20 courses).

## Functional Logic & "Special Axis"
- **Dual-Mode Login:** - **Student Login:** View-only access to their own profile.
    - **Main Programmer (Special Axis):** Triggered by username "Admin_Dev". This mode unlocks the "Master Controller" dashboard.
- **The Master Controller:** Ability to manually add students, edit marks of any student, and trigger a "Re-generate All Data" function.
- **Enrolment Guardrails:** - Toughness Check: Courses like "Strength of Materials" and "Math II" are flagged as 'Hard'.
    - Requirements: To enroll, a student must have >75% attendance in previous sem and >65% average marks. If not met, the UI must show a "Prerequisite Warning" modal.