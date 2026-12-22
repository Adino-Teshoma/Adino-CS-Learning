
import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.layout.*;
import javafx.stage.Stage;

public class JavaFXMenuBar extends Application {

    @Override
    public void start(Stage stage) {

        // 1. Create MenuBar
        MenuBar menuBar = new MenuBar();

        // 2. Create File menu
        Menu fileMenu = new Menu("File");

        MenuItem newItem = new MenuItem("New");
        MenuItem saveItem = new MenuItem("Save");
        MenuItem exitItem = new MenuItem("Exit");

        fileMenu.getItems().addAll(
                newItem, saveItem, new SeparatorMenuItem(), exitItem
        );

        // 3. Create Edit menu
        Menu editMenu = new Menu("Edit");

        MenuItem clearItem = new MenuItem("Clear");
        MenuItem aboutItem = new MenuItem("About");

        editMenu.getItems().addAll(clearItem, aboutItem);

        // 4. Add menus to MenuBar
        menuBar.getMenus().addAll(fileMenu, editMenu);

        // 5. Create application content
        Label title = new Label("Student Management System");

        TextField nameField = new TextField();
        nameField.setPromptText("Enter student name");

        TextField idField = new TextField();
        idField.setPromptText("Enter student ID");

        Label message = new Label("Welcome!");

        Button registerButton = new Button("Register");

        registerButton.setOnAction(e -> {

            if (nameField.getText().isEmpty() ||
                    idField.getText().isEmpty()) {

                message.setText("Please fill all fields.");

            } else {

                message.setText(
                        "Registered: " + nameField.getText()
                );
            }
        });

        // 6. New menu action
        newItem.setOnAction(e -> {
            nameField.clear();
            idField.clear();
            message.setText("New form is ready.");
        });

        // 7. Save menu action
        saveItem.setOnAction(e -> {

            Alert alert = new Alert(Alert.AlertType.INFORMATION);
            alert.setTitle("Save");
            alert.setHeaderText("Save Information");
            alert.setContentText("Save action selected.");
            alert.showAndWait();
        });

        // 8. Exit menu action
        exitItem.setOnAction(e -> stage.close());

        // 9. Clear menu action
        clearItem.setOnAction(e -> {
            nameField.clear();
            idField.clear();
            message.setText("Fields cleared.");
        });

        // 10. About menu action
        aboutItem.setOnAction(e -> {

            Alert alert = new Alert(Alert.AlertType.INFORMATION);
            alert.setTitle("About");
            alert.setHeaderText("Student Management System");
            alert.setContentText("Developed using JavaFX.");
            alert.showAndWait();
        });

        // 11. Arrange components
        VBox content = new VBox(
                15,
                title,
                new Label("Student Name:"),
                nameField,
                new Label("Student ID:"),
                idField,
                registerButton,
                message
        );

        content.setPadding(new javafx.geometry.Insets(20));

        BorderPane root = new BorderPane();

        root.setTop(menuBar);
        root.setCenter(content);

        // 12. Create Scene and Stage
        Scene scene = new Scene(root, 500, 400);

        stage.setTitle("JavaFX MenuBar Example");
        stage.setScene(scene);
        stage.show();
    }

    public static void main(String[] args) {
        launch(args);
    }
}
