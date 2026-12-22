
import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.Button;

import javafx.scene.layout.GridPane;

import javafx.stage.Stage;


public class GridExample extends Application {

    @Override
    public void start(Stage stage) {



        GridPane root = new GridPane();


        Button b1 = new Button("One");

        Button b2 = new Button("Two");

        Button b3 = new Button("Three");

        Button b4 = new Button("Four");


 

        root.add(b1, 0, 0);

        root.add(b2, 1, 0);

        root.add(b3, 0, 1);

 
        root.add(b4, 1, 1);


        root.setHgap(10);


        root.setVgap(10);


       

        Scene scene = new Scene(root, 400, 250);


        stage.setScene(scene);


        stage.setTitle("GridPane Example");


        stage.show();

    } // End of start()


    // 17. MAIN METHOD
    public static void main(String[] args) {

        launch(args);

    } // End of main()

} // End of class
