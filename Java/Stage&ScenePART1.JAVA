
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;
public class MyApp extends Application {

    @Override
    public void start(Stage primaryStage) {
      
        Label label = new Label("Welcome to JavaFX");
        TextField textField = new TextField();

        Button button = new Button("Click Me");

        VBox root = new VBox(10);

        root.getChildren().addAll(
            label,
            textField,
            button
        );
        Scene scene = new Scene(root, 400, 300);

        primaryStage.setScene(scene);
      
        primaryStage.show();

    } 

    public static void main(String[] args) {

        launch(args);
    } 

} 

