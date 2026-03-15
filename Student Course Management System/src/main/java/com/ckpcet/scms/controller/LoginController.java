package com.ckpcet.scms.controller;

import com.ckpcet.scms.Main;
import javafx.animation.FadeTransition;
import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.scene.Parent;
import javafx.scene.control.*;
import javafx.scene.layout.VBox;
import javafx.util.Duration;

import java.io.IOException;

public class LoginController {

    @FXML private VBox loginCard;
    @FXML private RadioButton rbStudent;
    @FXML private RadioButton rbAdmin;
    @FXML private ToggleGroup loginModeGroup;
    @FXML private VBox credentialsBox;
    @FXML private TextField txtUsername;
    @FXML private PasswordField txtPassword;
    @FXML private Button btnLogin;
    @FXML private Label lblError;

    @FXML
    public void initialize() {
        loginModeGroup.selectedToggleProperty().addListener((obs, oldVal, newVal) -> {
            if (newVal == rbAdmin) {
                showAdminFields(true);
            } else {
                showAdminFields(false);
            }
        });
    }

    private void showAdminFields(boolean show) {
        FadeTransition ft = new FadeTransition(Duration.millis(300), credentialsBox);
        if (show) {
            credentialsBox.setVisible(true);
            ft.setFromValue(0.0);
            ft.setToValue(1.0);
            // Change theme hint to Red (Special Axis)
            loginCard.setStyle("-fx-border-color: #B22222; -fx-border-width: 2px;");
        } else {
            ft.setFromValue(1.0);
            ft.setToValue(0.0);
            ft.setOnFinished(e -> credentialsBox.setVisible(false));
            // Reset theme
            loginCard.setStyle("");
        }
        ft.play();
    }

    @FXML
    public void handleLogin(ActionEvent event) {
        lblError.setText("");

        if (rbAdmin.isSelected()) {
            String user = txtUsername.getText();
            String pass = txtPassword.getText();

            // "Special Axis" (Admin Mode) credentials
            if ("Admin_Dev".equals(user) && "Pithwala_Dev_2026".equals(pass)) {
                loadAdminDashboard();
            } else {
                lblError.setText("Invalid Master Programmer credentials!");
            }
        } else {
            lblError.setText("Student View Mode: Please login via Admin for this demo.");
        }
    }

    private void loadAdminDashboard() {
        try {
            FXMLLoader loader = new FXMLLoader(getClass().getResource("/fxml/AdminDashboard.fxml"));
            Parent root = loader.load();

            // Apply Fade Transition to the new scene root
            root.setOpacity(0.0);
            Main.setRoot(root);

            FadeTransition ft = new FadeTransition(Duration.millis(800), root);
            ft.setFromValue(0.0);
            ft.setToValue(1.0);
            ft.play();

        } catch (IOException e) {
            e.printStackTrace();
            lblError.setText("Error loading Dashboard UI.");
        }
    }
}
