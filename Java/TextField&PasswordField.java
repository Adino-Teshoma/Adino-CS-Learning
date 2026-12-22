import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;

public class LoginApp extends Application {

    @Override
    public void start(Stage stage) {

        Label label1 = new Label("Username");

        TextField tf = new TextField();

        tf.setPromptText("Enter your username");

        Label label2 = new Label("Password");

        PasswordField pf = new PasswordField();

        pf.setPromptText("Enter your password");

        Button btn = new Button("Login");

        btn.setOnAction(e -> {

       
            String username = tf.getText();
            String password = pf.getText();

            System.out.println("Welcome " + username);
        });

        VBox root = new VBox(10);

        root.getChildren().addAll(
            label1, tf,
            label2, pf,
            btn
        );

        // Create Scene
        Scene scene = new Scene(root, 300, 250);

        // Set window title
        stage.setTitle("Login Application");

        // Set Scene on Stage
        stage.setScene(scene);

        // Display window
        stage.show();
    }

    public static void main(String[] args) {
        launch(args);
    }
}



import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;

public class TextAreaExample extends Application {

    @Override
    public void start(Stage stage) {

        // Create a Label
        Label label = new Label("Enter your message:");

        // Create TextArea
        TextArea ta = new TextArea();

        // Set the preferred number of visible rows
        ta.setPrefRowCount(5);

        // Set hint text
        ta.setPromptText("Write your message here...");

        // Enable text wrapping
        ta.setWrapText(true);

        // Create Button
        Button btn = new Button("Submit");

        // Handle button click
        btn.setOnAction(e -> {

            // Get text from TextArea
            String message = ta.getText();

            // Display the entered message
            System.out.println(message);
        });

        // Create VBox layout
        VBox root = new VBox(10);

        // Add controls to VBox
        root.getChildren().addAll(label, ta, btn);

        // Create Scene
        Scene scene = new Scene(root, 350, 300);

        // Set window title
        stage.setTitle("TextArea Example");

        // Set Scene
        stage.setScene(scene);

        // Display window
        stage.show();
    }

    public static void main(String[] args) {
        launch(args);
    }
}



import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;

public class RadioExample extends Application {

    @Override
    public void start(Stage stage) {

        // Create Label
        Label label = new Label("Select your department:");

        // Create RadioButtons
        RadioButton rb1 = new RadioButton("Computer Science");
        RadioButton rb2 = new RadioButton("Information Technology");
        RadioButton rb3 = new RadioButton("Software Engineering");

        // Create ToggleGroup
        ToggleGroup group = new ToggleGroup();

        // Add RadioButtons to the same group
        rb1.setToggleGroup(group);
        rb2.setToggleGroup(group);
        rb3.setToggleGroup(group);

        // Create Button
        Button btn = new Button("Submit");

        // Handle button click
        btn.setOnAction(e -> {

            // Get selected RadioButton
            RadioButton selected =
                (RadioButton) group.getSelectedToggle();

            // Check whether an option is selected
            if (selected != null) {

                // Display selected option
                System.out.println(
                    "Selected: " + selected.getText()
                );

            } else {

                // Display message if nothing is selected
                System.out.println("Please select an option");
            }
        });

        // Create VBox layout
        VBox root = new VBox(10);

        // Add all controls
        root.getChildren().addAll(
            label, rb1, rb2, rb3, btn
        );

        // Create Scene
        Scene scene = new Scene(root, 350, 250);

        // Set window title
        stage.setTitle("RadioButton Example");

        // Set Scene
        stage.setScene(scene);

        // Show window
        stage.show();
    }

    public static void main(String[] args) {
        launch(args);
    }
}



Exam Important Points
1. TextArea is used for multiple-line text input.
2. TextField is used for single-line text input.
3. setPrefRowCount(5) sets the preferred visible row count to five.
4. setWrapText(true) enables text wrapping.
5. RadioButton is used to select an option.
6. ToggleGroup groups RadioButtons.
7. RadioButtons in the same ToggleGroup allow only one selection at a time.
8. getSelectedToggle() returns the selected toggle, or null if none is selected.








