package com.ckpcet.scms.controller;

import com.ckpcet.scms.Main;
import com.ckpcet.scms.model.CourseRegistry;
import com.ckpcet.scms.model.MockDataGenerator;
import com.ckpcet.scms.model.Student;

import javafx.animation.TranslateTransition;
import javafx.beans.property.SimpleDoubleProperty;
import javafx.beans.property.SimpleStringProperty;
import javafx.collections.ObservableList;
import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.scene.Parent;
import javafx.scene.control.*;
import javafx.scene.layout.VBox;
import javafx.util.Duration;

import java.io.IOException;
import java.util.Optional;

public class AdminDashboardController {

    @FXML private VBox sidebar;
    @FXML private Button btnToggleSidebar;
    @FXML private TableView<Student> studentTable;
    
    @FXML private TableColumn<Student, String> colEnrollment;
    @FXML private TableColumn<Student, String> colRoll;
    @FXML private TableColumn<Student, String> colName;
    @FXML private TableColumn<Student, String> colCategory;
    @FXML private TableColumn<Student, Double> colAttendance;
    @FXML private TableColumn<Student, Double> colAvgMarks;

    private MockDataGenerator dataGenerator;
    private boolean sidebarVisible = true;

    @FXML
    public void initialize() {
        dataGenerator = new MockDataGenerator();
        setupTable();
        loadData();
    }

    private void setupTable() {
        colEnrollment.setCellValueFactory(data -> new SimpleStringProperty(String.valueOf(data.getValue().getEnrollmentNo())));
        colRoll.setCellValueFactory(data -> new SimpleStringProperty(data.getValue().getRollNo()));
        colName.setCellValueFactory(data -> new SimpleStringProperty(data.getValue().getName()));
        colCategory.setCellValueFactory(data -> new SimpleStringProperty(data.getValue().getCategory()));
        colAttendance.setCellValueFactory(data -> new SimpleDoubleProperty(data.getValue().getAttendance()).asObject());
        
        colAvgMarks.setCellValueFactory(data -> {
            double avg = data.getValue().getAverageMarks();
            // Round to 2 decimals
            avg = Math.round(avg * 100.0) / 100.0;
            return new SimpleDoubleProperty(avg).asObject();
        });

        // Row highlighting logic (Red if attendance < 75%)
        studentTable.setRowFactory(tv -> new TableRow<Student>() {
            @Override
            protected void updateItem(Student item, boolean empty) {
                super.updateItem(item, empty);
                if (item == null || empty) {
                    setStyle("");
                } else if (item.getAttendance() < 75.0) {
                    // Highlight low attendance rows
                    setStyle("-fx-background-color: #ffe6e6;");
                } else {
                    setStyle("");
                }
            }
        });
    }

    private void loadData() {
        studentTable.setItems(dataGenerator.getStudents());
    }

    @FXML
    public void handleToggleSidebar(ActionEvent event) {
        TranslateTransition transition = new TranslateTransition(Duration.millis(300), sidebar);
        if (sidebarVisible) {
            transition.setByX(-250);
            sidebarVisible = false;
        } else {
            transition.setByX(250);
            sidebarVisible = true;
        }
        transition.play();
    }

    @FXML
    public void handleRefreshData(ActionEvent event) {
        Alert alert = new Alert(Alert.AlertType.CONFIRMATION, "This will wipe current data and generate 50 new students. Continue?", ButtonType.YES, ButtonType.NO);
        alert.setTitle("Master Setup");
        alert.setHeaderText("Regenerate Mock Data");
        
        Optional<ButtonType> result = alert.showAndWait();
        if (result.isPresent() && result.get() == ButtonType.YES) {
            dataGenerator.refresh();
        }
    }

    @FXML
    public void handleAddStudent(ActionEvent event) {
        Alert alert = new Alert(Alert.AlertType.INFORMATION, "Add Student dialog would open here. Not fully implemented in this demo phase.");
        alert.show();
    }

    @FXML
    public void handleEnrollCourse(ActionEvent event) {
        Student selected = studentTable.getSelectionModel().getSelectedItem();
        if (selected == null) {
            new Alert(Alert.AlertType.WARNING, "Please select a student first from the table.").show();
            return;
        }

        // Simulating an attempt to enroll in a Hard Course (e.g., Thermodynamics)
        CourseRegistry.Course courseToEnroll = null;
        for (CourseRegistry.Course c : CourseRegistry.COURSES) {
            if ("Thermodynamics".equals(c.getName())) {
                courseToEnroll = c;
                break;
            }
        }

        if (courseToEnroll != null && courseToEnroll.getDifficulty() == CourseRegistry.CourseDifficulty.HARD) {
            // "Toughness" Guardrail Check
            double currentAvg = selected.getAverageMarks();
            if (selected.getAttendance() < 75.0 || currentAvg < 65.0) {
                showWarningDialog(selected, courseToEnroll.getName(), currentAvg);
                return;
            }
        }

        new Alert(Alert.AlertType.INFORMATION, "Successfully Enrolled " + selected.getName() + " in " + courseToEnroll.getName()).show();
    }

    private void showWarningDialog(Student student, String courseName, double avgMarks) {
        Alert alert = new Alert(Alert.AlertType.WARNING);
        alert.setTitle("Prerequisite Warning");
        alert.setHeaderText("Enrollment Blocked: HIGH DIFFICULTY COURSE");
        alert.setContentText(String.format("Cannot enroll %s into %s.\n\nMinimum Requirements:\n- Attendance >= 75%% (Current: %.1f%%)\n- Avg Marks >= 65%% (Current: %.1f%%)", 
            student.getName(), courseName, student.getAttendance(), avgMarks));
        
        // Apply custom styling
        DialogPane dialogPane = alert.getDialogPane();
        dialogPane.getStylesheets().add(getClass().getResource("/css/styles.css").toExternalForm());
        dialogPane.getStyleClass().add("warning-dialog");
        
        alert.showAndWait();
    }

    @FXML
    public void handleLogout(ActionEvent event) {
        try {
            Parent root = FXMLLoader.load(getClass().getResource("/fxml/Login.fxml"));
            Main.setRoot(root);
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
