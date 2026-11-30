import javafx.application.Application;
import javafx.animation.*;
import javafx.scene.*;
import javafx.scene.paint.Color;
import javafx.scene.shape.*;
import javafx.scene.text.Text;
import javafx.stage.Stage;
import javafx.util.Duration;
public class JavaFXShapes extends Application {

    @Override
    public void start(Stage stage) {

        // 1.my first code is about line and rotate
        Line line = new Line(50, 100, 160, 150);
      line.setStroke(Color.BLUE);
      line.setStrokeWidth(5);
        RotateTransition rotate = new RotateTransition(Duration.seconds(1),line);
       rotate.setByAngle(720);
       rotate.setCycleCount(Animation.INDEFINITE);
       rotate.play();
        // TRANSLATE TRANSITION
        TranslateTransition translate = new TranslateTransition(Duration.seconds(2), line);

        translate.setByX(200);
        translate.setByY(100);
        translate.setAutoReverse(true);
        translate.setCycleCount(Animation.INDEFINITE);
       translate.play();
        // 2. My second code about circle and scale
        Circle circle = new Circle(320, 120, 40);
        circle.setFill(Color.BLUE);

        ScaleTransition scale = new ScaleTransition(Duration.seconds(3), circle);
        scale.setToX(3.5);
        scale.setToY(3.5);
        scale.setAutoReverse(true);
        scale.setCycleCount(Animation.INDEFINITE);
        scale.play();
        // 3.My third is rectanale and Fade
        Rectangle rect = new Rectangle(500, 80, 120, 70);
        rect.setFill(Color.RED);

        FadeTransition fade = new FadeTransition(Duration.seconds(1), rect);
        fade.setFromValue(1);
        fade.setToValue(0.2);
        fade.setAutoReverse(true);
        fade.setCycleCount(Animation.INDEFINITE);
        fade.play();
        // 4. This my rounded rect with fill
        Rectangle rounded = new Rectangle(50, 250, 130, 70);
        rounded.setArcWidth(40);
        rounded.setArcHeight(40);
        rounded.setFill(Color.RED);

        FillTransition fill = new FillTransition(Duration.minutes(1), rounded);
        fill.setFromValue(Color.PINK);
        fill.setToValue(Color.PURPLE);
        fill.setAutoReverse(true);
        fill.setCycleCount(Animation.INDEFINITE);
        fill.play();
        // 5. This my ellipse
        Ellipse ellipse = new Ellipse(320, 280, 60, 35);
        ellipse.setFill(Color.LIGHTYELLOW);
        ellipse.setStroke(Color.BLACK);

        StrokeTransition stroke = new StrokeTransition(Duration.minutes(1), ellipse);
        stroke.setFromValue(Color.BLACK);
        stroke.setToValue(Color.RED);
        stroke.setAutoReverse(true);
        stroke.setCycleCount(Animation.INDEFINITE);
        stroke.play();
        // 6. POLYGON and SEQUENTIAL
        Polygon polygon = new Polygon(570.0, 180.0, 650.0, 250.0, 570.0, 320.0, 490.0, 250.0);
        polygon.setFill(Color.GREEN);
        polygon.setStroke(Color.BLACK);
        polygon.setStrokeWidth(3);

        RotateTransition rt = new RotateTransition(Duration.seconds(1), polygon);
        rt.setByAngle(90);

        PauseTransition ptr = new PauseTransition(Duration.minutes(1));

        FadeTransition pf = new FadeTransition(Duration.minutes(1), polygon);
        pf.setToValue(0.2);

        SequentialTransition seq = new SequentialTransition(rt, ptr, pf);
        seq.setCycleCount(Animation.INDEFINITE);
        seq.play();

        // 7.Polyline and Parallel
        Polyline polyline = new Polyline(80.0,450.0, 90.0,500.0, 130.0,450.0, 170.0,500.0, 210.0,450.0);
        polyline.setStroke(Color.BLUE);
        polyline.setStrokeWidth(3);
        polyline.setFill(Color.GREENYELLOW);

        ScaleTransition st = new ScaleTransition(Duration.seconds(2), polyline);
        st.setToX(1.3);
        st.setToY(1.3);
        st.setAutoReverse(true);
        st.setCycleCount(Animation.INDEFINITE);

        RotateTransition rot = new RotateTransition(Duration.seconds(2), polyline);
        rot.setByAngle(30);
        rot.setAutoReverse(true);
        rot.setCycleCount(Animation.INDEFINITE);
        rot.play();
        ParallelTransition parallel = new ParallelTransition(rotate, scale, rot);
        parallel.play();
        // 8. CUBIC CURVE
        CubicCurve cubic = new CubicCurve(300,470, 350,380, 430,550, 500,470);
        cubic.setStroke(Color.BLUE);
        cubic.setStrokeWidth(3);
        cubic.setFill(Color.PURPLE);
        // 9. QUAD CURVE
        QuadCurve quad = new QuadCurve(580,470, 650,380, 750,470);
        quad.setStroke(Color.DARKGREEN);
        quad.setStrokeWidth(3);
        quad.setFill(Color.LIGHTBLUE);
        // 10. PAUSE TRANSITION
        Text message = new Text(300, 600, "JavaFX Animations");

        PauseTransition pause = new PauseTransition(Duration.seconds(3));
        pause.setOnFinished(e -> message.setText("Animation Started!"));
        pause.play();
        // 11. PATH TRANSITION
        Path path = new Path(new MoveTo(600,400), new CubicCurveTo(650,330, 750,520, 850,400));

        Circle mover = new Circle(5, Color.RED);
        PathTransition pat = new PathTransition(Duration.seconds(4), path, mover);
        pat.setCycleCount(Animation.INDEFINITE);
        pat.play();
        // this my end and contain group
        Group root = new Group(line, circle, rect, rounded, ellipse, polygon, polyline, cubic, quad, path, mover, message);

        stage.setScene(new Scene(root, 200, 300));
        stage.setTitle("JavaFX Shapes and Transitions");
        stage.show();
    }
    public static void main(String[] args) {
        launch(args);


    }
}