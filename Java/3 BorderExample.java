
// 1. Import JavaFX Application
import javafx.application.Application;

// 2. Import Scene
import javafx.scene.Scene;

// 3. Import Button
import javafx.scene.control.Button;

// 4. Import BorderPane layout
import javafx.scene.layout.BorderPane;

// 5. Import Stage
import javafx.stage.Stage;


// 6. Create BorderExample class
public class BorderExample extends Application {

    // 7. Start method
    @Override
    public void start(Stage stage) {

        // 8. CREATE BORDERPANE

        // BorderPane provides five regions:
        // Top, Bottom, Left, Right and Center.
        BorderPane root = new BorderPane();


        // 9. CREATE FIVE BUTTONS

        // Button for TOP region.
        Button top = new Button("Top");

        // Button for BOTTOM region.
        Button bottom = new Button("Bottom");

        // Button for LEFT region.
        Button left = new Button("Left");

        // Button for RIGHT region.
        Button right = new Button("Right");

        // Button for CENTER region.
        Button center = new Button("Center");


        // 10. ADD BUTTONS TO BORDERPANE

        // Place the Top button at the top.
        root.setTop(top);

        // Place the Bottom button at the bottom.
        root.setBottom(bottom);

        // Place the Left button on the left.
        root.setLeft(left);

        // Place the Right button on the right.
        root.setRight(right);

        // Place the Center button in the center.
        root.setCenter(center);


        // 11. CREATE SCENE

        // 500 = Width.
        // 300 = Height.
        Scene scene = new Scene(root, 500, 300);


        // 12. SET SCENE
        stage.setScene(scene);


        // 13. SET TITLE
        stage.setTitle("BorderPane Example");


        // 14. SHOW WINDOW
        stage.show();

    } // End of start()


    // 15. MAIN METHOD
    public static void main(String[] args) {

        // Launch JavaFX application.
        launch(args);

    } // End of main()

} // End of class
