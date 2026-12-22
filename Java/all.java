// 1. Import Application class.
// Application is the base class for every JavaFX application.
import javafx.application.Application;

// 2. Import Scene class.
// Scene holds all the components displayed in the window.
import javafx.scene.Scene;

// 3. Import JavaFX controls.
// These include Button, Label, TextField, TextArea,
// RadioButton, CheckBox and ComboBox.
import javafx.scene.control.*;

// 4. Import JavaFX layouts.
import javafx.scene.layout.*;

// 5. Import Stage class.
// Stage represents the application window.
import javafx.stage.Stage;

// Import Orientation for TilePane.
import javafx.geometry.Orientation;

// Import Insets for spacing around layouts.
import javafx.geometry.Insets;

// Import Pos for alignment.
import javafx.geometry.Pos;


// 6. Create the main class.
// extends Application means this class is a JavaFX application.
public class MyJavaFX extends Application {


    // 7. The start() method is called automatically
    // when the JavaFX application starts.
    // Stage is the main application window.
    @Override
    public void start(Stage stage) {


        // ==========================================
        // PART 1: CREATE CONTROLS
        // ==========================================

        // 8. LABEL
        // Label displays read-only text.
        Label title = new Label("STUDENT REGISTRATION FORM");

        // Create another Label for the name.
        Label nameLabel = new Label("Student Name:");

        // 9. TEXTFIELD
        // TextField allows the user to enter one line of text.
        TextField nameField = new TextField();

        // Display hint text inside the TextField.
        nameField.setPromptText("Enter your name");


        // Create Label for email.
        Label emailLabel = new Label("Email:");

        // Create TextField for email.
        TextField emailField = new TextField();

        // Display hint text.
        emailField.setPromptText("Enter your email");


        // 10. RADIOBUTTON
        // RadioButton allows the user to select one option
        // from a group of choices.

        Label genderLabel = new Label("Gender:");

        RadioButton male = new RadioButton("Male");

        RadioButton female = new RadioButton("Female");

        // Create ToggleGroup to group the RadioButtons.
        ToggleGroup genderGroup = new ToggleGroup();

        // Put both RadioButtons inside the same group.
        // Only one can be selected at a time.
        male.setToggleGroup(genderGroup);
        female.setToggleGroup(genderGroup);


        // 11. CHECKBOX
        // CheckBox allows the user to select multiple options.

        Label hobbyLabel = new Label("Select Hobbies:");

        CheckBox programming = new CheckBox("Programming");

        CheckBox reading = new CheckBox("Reading");

        CheckBox football = new CheckBox("Football");


        // 12. COMBOBOX
        // ComboBox provides a drop-down list of options.

        Label departmentLabel = new Label("Department:");

        ComboBox<String> department = new ComboBox<>();

        // Add items to the ComboBox.
        department.getItems().addAll(
            "Computer Science",
            "Information Technology",
            "Software Engineering",
            "Information Systems"
        );

        // Display hint text.
        department.setPromptText("Select Department");


        // 13. TEXTAREA
        // TextArea allows the user to enter multiple lines.

        Label commentLabel = new Label("Additional Comments:");

        TextArea comments = new TextArea();

        // Set preferred visible row count.
        comments.setPrefRowCount(4);

        // Set hint text.
        comments.setPromptText("Write your comments here...");

        // Allow long text to wrap to the next line.
        comments.setWrapText(true);


        // 14. BUTTON
        // Button performs an action when clicked.

        Button submitButton = new Button("SUBMIT");

        // Create a Label to display the result.
        Label resultLabel = new Label("Please complete the form.");


        // ==========================================
        // PART 2: CREATE LAYOUTS
        // ==========================================


        // 15. HBOX
        // HBox arranges its children horizontally.
        // 10 means 10 pixels of spacing between children.

        HBox header = new HBox(10);

        // Center the title horizontally.
        header.setAlignment(Pos.CENTER);

        // Add title Label to HBox.
        header.getChildren().add(title);


        // 16. GRIDPANE
        // GridPane arranges controls in rows and columns.

        GridPane formGrid = new GridPane();

        // Set horizontal spacing between columns.
        formGrid.setHgap(10);

        // Set vertical spacing between rows.
        formGrid.setVgap(12);

        // Add padding inside GridPane.
        formGrid.setPadding(new Insets(15));

        // add(node, column, row)
        // Column index comes first; row index comes second.

        formGrid.add(nameLabel, 0, 0);
        formGrid.add(nameField, 1, 0);

        formGrid.add(emailLabel, 0, 1);
        formGrid.add(emailField, 1, 1);

        formGrid.add(genderLabel, 0, 2);

        // Put RadioButtons in an HBox.
        HBox genderBox = new HBox(15);
        genderBox.getChildren().addAll(male, female);

        // Add the gender HBox into GridPane.
        formGrid.add(genderBox, 1, 2);

        formGrid.add(departmentLabel, 0, 3);
        formGrid.add(department, 1, 3);


        // 17. TILEPANE
        // TilePane arranges its children in equal-sized tiles.
        // It can arrange items horizontally or vertically.

        TilePane hobbyPane = new TilePane();

        // Set horizontal orientation.
        hobbyPane.setOrientation(Orientation.HORIZONTAL);

        // Set horizontal spacing.
        hobbyPane.setHgap(15);

        // Set vertical spacing.
        hobbyPane.setVgap(10);

        // Add CheckBoxes to TilePane.
        hobbyPane.getChildren().addAll(
            programming,
            reading,
            football
        );


        // 18. VBOX
        // VBox arranges its children vertically.

        VBox formContent = new VBox(12);

        // Add padding around VBox.
        formContent.setPadding(new Insets(15));

        // Add all form components vertically.
        formContent.getChildren().addAll(
            formGrid,
            hobbyLabel,
            hobbyPane,
            commentLabel,
            comments
        );


        // 19. STACKPANE
        // StackPane places its children on top of one another.
        // Here it contains our VBox form.

        StackPane centerPane = new StackPane();

        // Add VBox to StackPane.
        centerPane.getChildren().add(formContent);


        // 20. ANCHORPANE
        // AnchorPane positions children using distances
        // from its top, bottom, left and right edges.

        AnchorPane bottomPane = new AnchorPane();

        // Add padding.
        bottomPane.setPadding(new Insets(15));

        // Put the result Label inside AnchorPane.
        bottomPane.getChildren().add(resultLabel);

        // Position resultLabel 15 pixels from the left.
        AnchorPane.setLeftAnchor(resultLabel, 15.0);

        // Position resultLabel 15 pixels from the top.
        AnchorPane.setTopAnchor(resultLabel, 15.0);

        // Add Submit Button.
        bottomPane.getChildren().add(submitButton);

        // Position Submit Button 15 pixels from the right.
        AnchorPane.setRightAnchor(submitButton, 15.0);

        // Position Submit Button 10 pixels from the top.
        AnchorPane.setTopAnchor(submitButton, 10.0);


        // 21. BORDERPANE
        // BorderPane divides the window into five areas:
        // TOP, BOTTOM, LEFT, RIGHT and CENTER.

        BorderPane root = new BorderPane();

        // Put HBox at the TOP.
        root.setTop(header);

        // Put AnchorPane at the BOTTOM.
        root.setBottom(bottomPane);

        // Put StackPane at the CENTER.
        root.setCenter(centerPane);

        // Add space around the BorderPane.
        root.setPadding(new Insets(10));


        // ==========================================
        // PART 3: BUTTON ACTION
        // ==========================================

        // This code runs when the Submit Button is clicked.

        submitButton.setOnAction(e -> {

            // Get the name entered by the user.
            String name = nameField.getText();

            // Get the email entered by the user.
            String email = emailField.getText();

            // Get the selected department.
            String selectedDepartment = department.getValue();

            // Get the selected RadioButton.
            RadioButton selectedGender =
                (RadioButton) genderGroup.getSelectedToggle();

            // Check whether a gender was selected.
            String gender = "Not selected";

            if (selectedGender != null) {
                gender = selectedGender.getText();
            }

            // Get selected hobbies.
            String hobbies = "";

            if (programming.isSelected()) {
                hobbies += "Programming ";
            }

            if (reading.isSelected()) {
                hobbies += "Reading ";
            }

            if (football.isSelected()) {
                hobbies += "Football ";
            }

            // Get comments from TextArea.
            String message = comments.getText();

            // Display the information in the console.
            System.out.println("===== STUDENT INFORMATION =====");

            System.out.println("Name: " + name);

            System.out.println("Email: " + email);

            System.out.println("Gender: " + gender);

            System.out.println("Department: " + selectedDepartment);

            System.out.println("Hobbies: " + hobbies);

            System.out.println("Comments: " + message);

            // Update the result Label in the window.
            resultLabel.setText("Submitted successfully!");

        });


        // ==========================================
        // PART 4: SCENE AND STAGE
        // ==========================================

        // 22. SCENE
        // Scene holds the root layout and all its children.
        // 650 = width, 650 = height.
        Scene scene = new Scene(root, 650, 650);

        // 23. STAGE
        // Set the title of the application window.
        stage.setTitle("Student Registration System");

        // Put Scene inside Stage.
        stage.setScene(scene);

        // Display the application window.
        stage.show();

    }


    // ==========================================
    // PART 5: MAIN METHOD
    // ==========================================

    // Main method starts the Java program.
    public static void main(String[] args) {

        // Launch the JavaFX application.
        launch(args);
    }
}