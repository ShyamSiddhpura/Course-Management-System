package com.ckpcet.scms.model;

import javafx.collections.FXCollections;
import javafx.collections.ObservableList;

import java.util.Random;

public class MockDataGenerator {

    private static final String[] SURNAMES = {"Patel", "Shah", "Vashi", "Mewada", "Gajiwala", "Desai", "Mehta", "Parekh"};
    private static final String[] FIRST_NAMES = {"Aarav", "Diya", "Rohan", "Maya", "Karan", "Priya", "Rahul", "Neha", "Amit", "Kavya"};
    private static final String[] CATEGORIES = {"General", "SEBC", "SC", "ST"};
    
    // Core data store holding the observable list of students
    private ObservableList<Student> students;

    public MockDataGenerator() {
        this.students = FXCollections.observableArrayList();
        generateData();
    }

    public void refresh() {
        this.students.clear();
        generateData();
    }

    private void generateData() {
        Random random = new Random();
        for (int i = 1; i <= 50; i++) {
            // Generate Name
            String firstName = FIRST_NAMES[random.nextInt(FIRST_NAMES.length)];
            String lastName = SURNAMES[random.nextInt(SURNAMES.length)];
            String name = firstName + " " + lastName;

            // Generate Roll No and Enrollment No
            String rollNo = String.format("CKP-26-%03d", i);
            long enrollmentNo = 202603100000L + i;

            // Generate Category
            String category = CATEGORIES[random.nextInt(CATEGORIES.length)];

            // Generate Attendance (55.0 to 98.0)
            double attendance = 55.0 + (43.0 * random.nextDouble());
            // Round to 1 decimal place
            attendance = Math.round(attendance * 10.0) / 10.0;

            Student student = new Student(name, rollNo, enrollmentNo, category, attendance);

            // Generate marks for all 20 courses (0 - 100)
            for (CourseRegistry.Course course : CourseRegistry.COURSES) {
                // Bias some marks for realism depending on attendance or difficulty
                int baseMark = (int) (attendance - 20) + random.nextInt(40);
                if (course.getDifficulty() == CourseRegistry.CourseDifficulty.HARD) {
                    baseMark -= 10;
                }
                if (baseMark < 0) baseMark = random.nextInt(35); // Fail but not negative
                if (baseMark > 100) baseMark = 100;
                
                student.setMark(course.getName(), baseMark);
            }

            students.add(student);
        }
    }

    public ObservableList<Student> getStudents() {
        return students;
    }
}
