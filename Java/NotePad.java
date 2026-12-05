import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.layout.BorderPane;
import javafx.stage.Stage;

public class NotepadMenuApp extends Application {

    @Override
    public void start(Stage stage) {
        MenuBar menuBar = new MenuBar();

        // 1. File Menu
        Menu fileMenu = new Menu("File");
        MenuItem newItem = new MenuItem("New");
        MenuItem openItem = new MenuItem("Open");
        MenuItem saveItem = new MenuItem("Save");
        MenuItem saveAsItem = new MenuItem("Save As");
        MenuItem printItem = new MenuItem("Print");
        MenuItem exitItem = new MenuItem("Exit");
        fileMenu.getItems().addAll(newItem, openItem, saveItem, saveAsItem, new SeparatorMenuItem(), printItem, exitItem);

        // 2. Edit Menu
        Menu editMenu = new Menu("Edit");
        MenuItem copyItem = new MenuItem("Copy");
        MenuItem pasteItem = new MenuItem("Paste");
        MenuItem findItem = new MenuItem("Find");
        MenuItem findPreviousItem = new MenuItem("Find Previous");
        MenuItem findNextItem = new MenuItem("Find Next");
        MenuItem selectAllItem = new MenuItem("Select All");
        editMenu.getItems().addAll(copyItem, pasteItem, new SeparatorMenuItem(), findItem, findPreviousItem, findNextItem, new SeparatorMenuItem(), selectAllItem);

        // 3. Format Menu
        Menu formatMenu = new Menu("Format");
        CheckMenuItem wordWrapItem = new CheckMenuItem("Word Wrap");
        MenuItem fontItem = new MenuItem("Font");
        formatMenu.getItems().addAll(wordWrapItem, fontItem);

        // 4. View Menu
        Menu viewMenu = new Menu("View");
        MenuItem zoomItem = new MenuItem("Zoom");
        CheckMenuItem statusBarItem = new CheckMenuItem("Status Bar");
        viewMenu.getItems().addAll(zoomItem, statusBarItem);

        // 5. Help Menu
        Menu helpMenu = new Menu("Help");
        MenuItem viewHelpItem = new MenuItem("View Help");
        MenuItem sendFeedbackItem = new MenuItem("Send Feedback");
        MenuItem aboutNotepadItem = new MenuItem("About Notepad");
        helpMenu.getItems().addAll(viewHelpItem, sendFeedbackItem, new SeparatorMenuItem(), aboutNotepadItem);

        menuBar.getMenus().addAll(fileMenu, editMenu, formatMenu, viewMenu, helpMenu);

        TextArea textArea = new TextArea();

        BorderPane root = new BorderPane();
        root.setTop(menuBar);
        root.setCenter(textArea);

        Scene scene = new Scene(root, 600, 400);
        stage.setScene(scene);
        stage.setTitle("Example Notepad");
        stage.show();
    }

    public static void main(String[] args) {
        launch(args);
    }
}
