package com.ckpcet.scms.model;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class CourseRegistry {

    public enum CourseDifficulty {
        EASY, MEDIUM, HARD
    }

    public static class Course {
        private String name;
        private CourseDifficulty difficulty;

        public Course(String name, CourseDifficulty difficulty) {
            this.name = name;
            this.difficulty = difficulty;
        }

        public String getName() {
            return name;
        }

        public CourseDifficulty getDifficulty() {
            return difficulty;
        }
    }

    public static final List<Course> COURSES;

    static {
        List<Course> list = new ArrayList<>();
        list.add(new Course("Engineering Mathematics – I", CourseDifficulty.MEDIUM));
        list.add(new Course("Engineering Mathematics – II", CourseDifficulty.HARD));
        list.add(new Course("Engineering Physics", CourseDifficulty.MEDIUM));
        list.add(new Course("Engineering Chemistry", CourseDifficulty.MEDIUM));
        list.add(new Course("Programming in C", CourseDifficulty.MEDIUM));
        list.add(new Course("Object Oriented Programming (Java)", CourseDifficulty.MEDIUM));
        list.add(new Course("Data Structures", CourseDifficulty.MEDIUM));
        list.add(new Course("Database Management System", CourseDifficulty.MEDIUM));
        list.add(new Course("Operating Systems", CourseDifficulty.MEDIUM));
        list.add(new Course("Computer Networks", CourseDifficulty.MEDIUM));
        list.add(new Course("Digital Electronics", CourseDifficulty.MEDIUM));
        list.add(new Course("Basic Electrical Engineering", CourseDifficulty.MEDIUM));
        list.add(new Course("Engineering Mechanics", CourseDifficulty.HARD));
        list.add(new Course("Thermodynamics", CourseDifficulty.HARD));
        list.add(new Course("Fluid Mechanics", CourseDifficulty.HARD));
        list.add(new Course("Strength of Materials", CourseDifficulty.HARD));
        list.add(new Course("Software Engineering", CourseDifficulty.MEDIUM));
        list.add(new Course("Web Development", CourseDifficulty.EASY));
        list.add(new Course("Environmental Studies", CourseDifficulty.EASY));
        list.add(new Course("Engineering Graphics & Design", CourseDifficulty.EASY));

        COURSES = Collections.unmodifiableList(list);
    }
}
