package com.ckpcet.scms.model;

import javafx.beans.property.DoubleProperty;
import javafx.beans.property.SimpleDoubleProperty;

import java.util.LinkedHashMap;
import java.util.Map;

public class Student {
    private String name;
    private String rollNo;
    private long enrollmentNo;
    private String category;
    private DoubleProperty attendance;
    private Map<String, Integer> marks;

    public Student(String name, String rollNo, long enrollmentNo, String category, double attendance) {
        this.name = name;
        this.rollNo = rollNo;
        this.enrollmentNo = enrollmentNo;
        this.category = category;
        this.attendance = new SimpleDoubleProperty(attendance);
        this.marks = new LinkedHashMap<>();
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getRollNo() {
        return rollNo;
    }

    public void setRollNo(String rollNo) {
        this.rollNo = rollNo;
    }

    public long getEnrollmentNo() {
        return enrollmentNo;
    }

    public void setEnrollmentNo(long enrollmentNo) {
        this.enrollmentNo = enrollmentNo;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public double getAttendance() {
        return attendance.get();
    }

    public DoubleProperty attendanceProperty() {
        return attendance;
    }

    public void setAttendance(double attendance) {
        this.attendance.set(attendance);
    }

    public Map<String, Integer> getMarks() {
        return marks;
    }

    public void setMarks(Map<String, Integer> marks) {
        this.marks = marks;
    }

    /**
     * Set a mark for a specific course.
     */
    public void setMark(String courseName, int mark) {
        if (mark < 0) mark = 0;
        if (mark > 100) mark = 100;
        this.marks.put(courseName, mark);
    }

    /**
     * Ensure we safely calculate the average without division by zero.
     */
    public double getAverageMarks() {
        if (marks.isEmpty()) return 0.0;
        double total = 0.0;
        for (int mark : marks.values()) {
            total += mark;
        }
        return total / marks.size();
    }

    @Override
    public String toString() {
        return "Student{" +
                "name='" + name + '\'' +
                ", rollNo='" + rollNo + '\'' +
                ", enrollmentNo=" + enrollmentNo +
                ", category='" + category + '\'' +
                ", attendance=" + getAttendance() +
                '}';
    }
}
