topic(9);

// Mobile platforms
q("s6", "In the course setup with Django and Flutter, what is each one's role?",
  ["Django is the backend service, Flutter is the frontend", "Flutter is the backend service, Django is the frontend", "Both render the user interface on the phone", "Django stores files, Flutter stores the database"],
  ["Right. Django provides data through an API, Flutter shows it.", "This is swapped.", "Only Flutter draws the mobile UI.", "The database sits behind Django."]);
q("s8", "Why separate backend and frontend development?",
  ["Each layer can change without breaking the whole system", "It makes the app work without any network access", "It means that only one programming language is needed overall", "It removes the need for testing both sides"],
  ["Right. Updates and debugging get easier.", "The two sides talk over the network.", "It often means two languages, here Python and Dart.", "Both sides still need tests."]);
q("s11", "What key distinction between web and mobile apps do the slides point out?",
  ["Web apps are installed on servers, mobile apps on users' devices", "Web apps need planning and design, while mobile apps can skip those stages", "Web apps use a database, mobile apps can never use one", "Web apps need maintenance, mobile apps do not"],
  ["Right. This changes how updates, testing and user experience are handled.", "MADLC also starts with planning.", "Mobile apps can use databases too.", "Maintenance is part of MADLC."]);
q("s11", "What does MADLC stand for?",
  ["Mobile Application Development Life Cycle", "Multi-platform App Deployment Layer Code", "Mobile Architecture Design Logic Component", "Managed Application Data Link Control"],
  ["Right. It is like SDLC, adapted for mobile.", "Made-up name.", "Made-up name.", "Made-up name."]);
q("s10", "In the MADLC diagram, which two stages repeat until the final prototype is ready?",
  ["Prototyping and testing", "Identification and design", "Design and development", "Testing and maintenance"],
  ["Right. The arrow goes from testing back to prototyping.", "These happen once at the start of the diagram.", "The loop arrow is not between these.", "Maintenance comes after the loop ends."]);
q("s13", "Which challenge is typical for mobile apps compared to web apps?",
  ["Hardware fragmentation and OS compatibility", "Choosing a domain name for the app", "Writing HTML that all of the browsers accept", "Keeping one server online"],
  ["Right. The slides also mention offline access and updates through app stores.", "That is a web concern.", "That is a web concern.", "That is a server concern, for web as well."]);
q("s15", "Which IDE is Apple's integrated development environment?",
  ["Xcode", "Android Studio", "DartPad", "VS Code"],
  ["Right. It is used with Swift, among others.", "That is the IDE for Android.", "That is an online Dart playground.", "That is a general editor by Microsoft."]);
q("s17", "Why do many developers pick Flutter over working in Android Studio and Xcode separately?",
  ["One codebase compiles to both Android and iOS", "Flutter apps do not need any testing on devices", "Flutter apps skip the app store review process", "Flutter converts existing Swift code into Kotlin"],
  ["Right. Less duplicate coding and less maintenance.", "Testing is still needed.", "Store policies still apply.", "It does not convert native code."]);

// Flutter
q("s20", "How do the slides define Flutter?",
  ["Google's UI toolkit for natively compiled apps from one codebase", "Apple's framework for building apps on iOS and macOS devices", "A JavaScript library for building pages in the browser", "A backend framework written in the Dart language"],
  ["Right. Mobile, web, desktop and embedded.", "Flutter comes from Google.", "Flutter uses Dart and is not a JS library.", "Flutter is for user interfaces."]);
q("s25", "Flutter does not use native UI components. How does it still get native performance?",
  ["Its own engine draws every pixel and the code compiles to machine code", "It shows the app inside a hidden web view that is optimised for speed", "It asks the operating system to draw each button and label", "It sends the drawing work to a remote server and streams it"],
  ["Right. The slides name Skia as the rendering engine.", "That is how Cordova-style tools work.", "That would be using native components.", "Everything is drawn on the device."]);
q("s25", "Which rendering engine do the slides name for Flutter?",
  ["Skia", "WebKit", "OpenAPI", "Cocoa Touch"],
  ["Right. Newer Flutter versions also use Impeller, but the slides say Skia.", "WebKit is a browser engine.", "OpenAPI is a way to describe APIs.", "Cocoa Touch is an iOS layer."]);
q("s23", "What does the embedder layer do in Flutter?",
  ["Handles communication with the specific platform", "Holds the widgets that you write in `lib/`", "Turns JSON from the backend into Dart objects and back", "Keeps the state of every StatefulWidget"],
  ["Right. It connects the engine to each OS: its APIs, rendering surfaces and hardware.", "Your widgets live in the Dart layer above.", "That is `dart:convert` or generated code.", "State objects do that."]);
q("s23", "You compile a Flutter app for Android and for iOS. What are the results?",
  ["APK for Android, IPA for iOS", "IPA for Android, APK for iOS", "An HTML file for both platforms", "A `.dart` file for both platforms"],
  ["Right. Both are natively compiled binaries.", "This is swapped.", "HTML is only used for the web target.", "Dart source is the input, not the output."]);
q("s51", "What sets Flutter apart from older tools such as Cordova or Xamarin?",
  ["It renders the UI itself, without web views or bridging layers", "It is the only one that can produce apps for both platforms", "It uses HTML and CSS to describe the user interface", "It needs a separate project for each target platform"],
  ["Right. Web views and bridges slow things down.", "The older tools are cross-platform as well.", "Cordova does that.", "Flutter uses a single codebase."]);
q("s46", "Flutter UIs are called declarative. What does that mean in practice?",
  ["You describe the UI, and it updates when the state changes", "You write step-by-step commands to repaint each element", "You declare all variables at the top of the file", "You design the UI by dragging items in an editor"],
  ["Right. You say what the screen looks like for a state, and Flutter does the redrawing.", "That is the imperative style.", "It has nothing to do with variable position.", "Flutter UIs are written in code."]);
q("s52", "Which problem is NOT on the slides' list of things Flutter wants to solve?",
  ["Weak password storage in apps", "Long build and compile time", "Having to learn multiple languages", "Long and expensive development cycles"],
  ["Right. Security of passwords is not on that list.", "This is on the list.", "This is on the list.", "This is on the list."]);
q("s29", "What is the main benefit of Django as a backend for a Flutter app?",
  ["It manages data, authentication and APIs in a structured way", "It draws Flutter widgets on the server to save battery", "It compiles the Dart code into an APK file for each Android device", "It makes the app work fully offline"],
  ["Right. Flutter can then focus on the user experience.", "Widgets are drawn on the device.", "The Flutter tools do that.", "A remote backend needs a connection."]);

// Dart
q("s31", "Where does a Dart program start running?",
  ["In the `main()` function", "In the `build()` method", "In `pubspec.yaml`", "In the first class of the file"],
  ["Right. In a Flutter app, `main()` then calls `runApp()`.", "That builds a widget, and only runs later.", "That file lists dependencies and assets.", "Class order does not matter."]);
q("s33", "Why is DartPad useful for beginners?",
  ["There is no local setup, so you can focus on the language", "It is the only place where Dart code can be compiled", "It writes the Dart code for you from a description", "It publishes your app to the app stores"],
  ["Right. It runs in the browser.", "You can also install Dart or Flutter locally.", "You write the code yourself.", "It is only a playground."]);
q("s36", "Dart is strongly typed, but type annotations are optional. How is that possible?",
  ["Dart can infer the types", "Types can change after the first value", "Every variable is stored as a `String`", "Types are only checked in release mode"],
  ["Right. With `var number = 42;` Dart knows it is an `int`.", "A variable keeps the type it was given.", "Each value keeps its own type.", "Types are checked at compile time."]);
q("s35", "What is the type of `number` after `var number = 42;`?",
  ["`int`", "`dynamic`", "`Object?`", "`String`"],
  ["Right. `var` uses type inference.", "`var` with a value gives a fixed type, not `dynamic`.", "The inferred type is more specific.", "There are no quotes, so it is not text."]);
q("s35", "What does this print?",
  ["`The number is 42.`", "`The number is $aNumber.`", "`The number is aNumber.`", "Nothing, it is a compile error"],
  ["Right. `$` inserts the variable's value into the string.", "Single quotes in Dart also support `$`.", "The `$` makes Dart use the value.", "The code is valid."],
  "void printInteger(int aNumber) {\n  print('The number is $aNumber.');\n}\n\nvoid main() {\n  var number = 42;\n  printInteger(number);\n}");
q("s36", "In a statically typed language, when is the type of a variable known?",
  ["At compile time", "Only at runtime", "When the app is installed", "After the first garbage collection"],
  ["Right. The slides list C, C++ and Java as examples.", "That describes dynamic typing, such as JavaScript or Python.", "Installation has no role here.", "Garbage collection is about memory."]);
q("s38", "How does static typing with type inference help developers?",
  ["Errors are caught at compile time while the code stays short", "The code runs without being compiled first, so testing is quicker", "Variables can change their type at any moment", "Null values are no longer possible in Dart"],
  ["Right. You get safety and short syntax.", "Compilation is where the checks happen.", "A variable keeps its type.", "Nullable types still exist."]);
q("s39", "With null safety on, how do you declare a string that may be null?",
  ["`String? name;`", "`String name?;`", "`?String name;`", "`null String name;`"],
  ["Right. The question mark goes at the end of the type.", "The mark belongs to the type, not the name.", "The mark comes after the type.", "This is not Dart syntax."]);
q("s41", "Why does null safety make apps more reliable?",
  ["Missing values must be handled at compile time", "Null values are turned into empty strings at runtime", "The app restarts itself after a null error", "It removes null checks from the code"],
  ["Right. The error shows up before the app runs.", "Dart does not convert null for you.", "It prevents the error in the first place.", "You still write checks for nullable values."]);
q("s39", "With null safety enabled, which type do the slides use to say any type is allowed?",
  ["`Object?`", "`var?`", "`List<int>`", "`Widget`"],
  ["Right. It accepts any object and also null.", "`var` is not a type.", "That is only a list of integers.", "That is only for Flutter widgets."]);
q("s39", "What does `List<int>` mean in Dart?",
  ["A list that holds only integers", "A list with a fixed length", "A list that converts text to integers", "A function that returns an integer"],
  ["Right. This is a generic type.", "The length is not part of this type.", "No conversion takes place.", "It is a type, not a function."]);
q("s42", "How do you make an identifier private to its library in Dart?",
  ["Start its name with an underscore", "Put the `private` keyword before it", "Write its name in capital letters", "Declare it inside the `main()` function"],
  ["Right, as in `_MyHomePageState`.", "Dart has no `private` keyword.", "Capital letters do not change access.", "That makes it local to the function, not library-private."]);
q("s42", "Which keywords does Dart NOT have, unlike Java?",
  ["`public`, `protected` and `private`", "`class`, `extends` and `void`", "`if`, `else` and `for`", "`return`, `var` and `final`"],
  ["Right. Dart uses the underscore for privacy.", "Dart has all of these.", "Dart has all of these.", "Dart has all of these."]);
q("s42", "Which statement about Dart functions is true?",
  ["Functions can exist outside a class and inside other functions", "Functions must always belong to a class, the same way as in Java", "Functions cannot be declared inside other functions", "Functions must always declare a return type"],
  ["Right. Top-level and nested functions are both allowed.", "`main()` itself is a top-level function.", "Nested or local functions are allowed.", "The return type can be left out."]);
q("s43", "What is the difference between an expression and a statement in Dart?",
  ["An expression has a runtime value, a statement does not", "A statement has a runtime value, an expression does not", "Expressions belong to classes, statements to functions", "There is no difference between them in Dart"],
  ["Right. For example `a + b` is an expression, an `if` block is a statement.", "This is swapped.", "Both can appear in functions.", "The slides separate the two."]);
q("s43", "Which Dart identifier is NOT valid?",
  ["`2ndPage`", "`_page2`", "`page_2`", "`secondPage`"],
  ["Right. A name starts with a letter or an underscore, not a digit.", "Starting with an underscore is fine, it makes it private.", "Digits and underscores are fine after the first character.", "Plain letters are fine."]);
q("s43", "Which two kinds of problems can Dart tools report, according to the slides?",
  ["Warnings and errors", "Bugs and crashes", "Hints and failures", "Exceptions and tests"],
  ["Right. Warnings do not stop the program from running, errors can.", "These are general words, not the two kinds listed.", "Not the terms in the slides.", "Not the terms in the slides."]);
q("s36", "Complete the sentence from the slides: everything you can place in a Dart variable is...",
  ["an object", "a widget", "a string", "a function"],
  ["Right, and every object is an instance of a class.", "Everything is a widget is said about Flutter's UI, not about Dart variables.", "Strings are only one kind of object.", "Functions are only one kind of object."]);

// Project structure and architecture
q("s54", "Where does the main application code of a Flutter project live?",
  ["`lib/`", "`android/`", "`test/`", "`pubspec.yaml`"],
  ["Right. It usually starts with `lib/main.dart`.", "That holds Android configuration.", "That holds tests.", "That is a file for dependencies and assets."]);
q("s54", "Which file manages dependencies and assets in a Flutter project?",
  ["`pubspec.yaml`", "`main.dart`", "`AndroidManifest.xml`", "`requirements.txt`"],
  ["Right. You also find the app's name and version there.", "That is where the app starts.", "That is Android configuration, such as permissions.", "That is the Python way."]);
q("s55", "Which command makes a new Flutter project called my_app?",
  ["`flutter create my_app`", "`flutter new my_app`", "`flutter init my_app`", "`dart start my_app`"],
  ["Right. It makes a folder with that name and a starter app inside.", "There is no such command.", "There is no such command.", "There is no such command."]);
q("s59", "Why might Flutter developers prefer MVVM over MVC?",
  ["The view updates by itself when the data changes", "It is the only pattern that allows a separate model", "It puts all of the logic inside the view", "It does not need any classes at all"],
  ["Right. It fits Flutter's reactive UI and cuts manual syncing.", "MVC and MVP have a model too.", "The goal is the opposite.", "It still has Model, View and ViewModel."]);
q("s57", "In which pattern does the middle part talk to the view only through an interface, so it can be tested alone?",
  ["MVP", "MVC", "MVVM", "MTV"],
  ["Right. The Presenter does not talk to the view directly.", "The Controller handles input and updates the model or view.", "The ViewModel is used for data binding.", "That is Django's pattern."]);
q("s57", "In MVC, what is the controller responsible for?",
  ["Handling user input, then updating the model or the view", "Drawing the widgets on the screen of the device", "Storing the data and telling the view through data binding", "Binding the view to the data automatically"],
  ["Right. It sits between the user's actions and the data.", "That is the view.", "The model holds the data, and data binding belongs to MVVM.", "Data binding belongs to MVVM."]);

// Widgets
q("s64", "Which widget in the slides is an example of an interaction element?",
  ["`GestureDetector`", "`MediaQuery.of()`", "`Theme`", "`Padding`"],
  ["Right. It responds to the user's gestures.", "That reads the screen size.", "That is a style element.", "That is a layout element."]);
q("s64", "According to the slides, what kind of widget is `Padding`?",
  ["A layout element", "A visual element", "A style element", "An interaction element"],
  ["Right. It defines space around a widget.", "`Text` or a button would be visual.", "`Theme` would be style.", "`GestureDetector` would be interaction."]);
q("s63", "Why does Flutter build everything out of widgets?",
  ["It gives one consistent and composable model for the UI", "It makes the app files smaller than any native app", "It lets the operating system draw each element in its own style", "It avoids having any parent and child relations"],
  ["Right. From buttons to layouts, it is all the same idea.", "Size is not the reason given.", "Flutter draws the elements itself.", "The widget tree is all about parents and children."]);
q("s68", "Something changes and Flutter rebuilds only part of the widget tree. Why?",
  ["It avoids needless rendering and keeps the app smooth", "It cannot reach the widgets in the other parts of the tree", "The other widgets have been deleted by then", "The operating system only allows small updates"],
  ["Right. Selective rebuilding helps performance.", "It could rebuild them, it just does not need to.", "They stay in the tree.", "This is Flutter's own choice."]);
q("s65", "What is the widget tree?",
  ["The logical representation of all the UI's widgets", "The folder structure of the `lib/` directory", "A list of all the packages and assets used by the app", "The history of screens the user has opened"],
  ["Right. Parents contain children, and that defines the structure of the UI.", "Folders are not widgets.", "That is `pubspec.yaml`.", "That is the Navigator's stack."]);
q("s69", "What is the job of `runApp()` here?",
  ["It starts Flutter with `MyApp` as the root widget", "It installs the app on the connected device", "It opens a new screen on top of the `MyApp` widget", "It calls `setState()` on `MyApp`"],
  ["Right. The widget tree starts from there.", "The `flutter run` command does that.", "That is `Navigator.push()`.", "`MyApp` is stateless and has no `setState()`."],
  "void main() => runApp(MyApp());");
q("s69", "In the slide example, which widget has the `appBar` and `body` properties?",
  ["`Scaffold`", "`MaterialApp`", "`AppBar`", "`Text`"],
  ["Right. `MaterialApp` has `home`, and `Scaffold` sits there.", "It has `home`, not `appBar`.", "It has `title`.", "It only shows text."]);
q("s75", "When is a `StatelessWidget` the right choice?",
  ["For a label that never changes by itself", "For a form that reacts while the user types", "For a counter that goes up with each tap", "For a slider that the user can drag"],
  ["Right. Static labels, images and decoration.", "A form changes with user input.", "The count is changing state.", "The slider position is changing state."]);
q("s70", "When does a `StatelessWidget` get rebuilt, according to the slides?",
  ["When its parent tells it to", "When it calls `setState()`", "Every second by default", "Only after a full restart"],
  ["Right. That makes it light and efficient.", "It has no `setState()`.", "There is no such timer.", "A rebuild does not need a restart."]);
q("s72", "A `StatefulWidget` is immutable. Where does its changing data live?",
  ["In a separate `State` object", "In the widget's constructor", "In the `pubspec.yaml` file", "In the `MaterialApp` widget"],
  ["Right. The widget and its state are paired.", "Constructor values are fixed.", "That file is for the project setup.", "That is the app's root, not the place for it."]);
q("s72", "Which method must a `StatefulWidget` implement to connect to its state?",
  ["`createState()`", "`setState()`", "`initState()`", "`build()`"],
  ["Right. It returns the `State` object, for example `_MyHomePageState`.", "That is called on the State to trigger a rebuild.", "That runs once on the State at the start.", "For a stateful widget, `build()` is in the State class."]);
q("s72", "You change a variable in a `State` object, but the screen stays the same. What did you most likely forget?",
  ["To change it inside `setState()`", "To call `createState()` again", "To restart the emulator", "To call `runApp()` again"],
  ["Right. `setState()` tells Flutter to rebuild that part.", "Flutter calls that once for you.", "A restart would also lose the state.", "That is only for starting the app."]);
q("s76", "What problem does `InheritedWidget` solve?",
  ["Sharing data down the tree without passing it by hand", "Copying the code of one widget into another widget", "Keeping the data on the device after the app is closed", "Letting two widgets overlap on the screen"],
  ["Right. You do not need to pass it through every constructor.", "It has nothing to do with copying code.", "It only works while the app is running.", "That is the `Stack` widget."]);
q("s76", "Which is a common real-world use of an inherited widget?",
  ["`Theme` and `MediaQuery`", "`Row` and `Column`", "`Text` and `Icon`", "`Form` and `TextFormField`"],
  ["Right. They give colors and screen size to everything below.", "These arrange children.", "These show content.", "These collect input."]);

// Hot reload
q("s81", "What does hot reload do?",
  ["Updates the code and keeps the app state", "Updates the code and clears the app state", "Recompiles the Kotlin and Swift code too", "Runs `main()` and `initState()` again"],
  ["Right. It rebuilds the widget tree with the new code.", "That is hot restart.", "That is a full restart.", "Hot reload does not rerun them."]);
q("s81", "You changed code inside `initState()`. What is the fastest way to see the effect?",
  ["Hot restart", "Hot reload", "Full restart", "Reinstalling the SDK"],
  ["Right. The slides advise hot restart for initialization logic.", "Hot reload does not rerun `initState()`.", "It works, but takes longer than needed.", "The SDK has nothing to do with it."]);
q("s81", "You added a new dependency to the project. Which one do you need?",
  ["Full restart", "Hot reload", "Hot restart", "Nothing at all"],
  ["Right. The slides say so for configuration and dependency changes.", "Good for UI tweaks only.", "It does not recompile the platform code.", "The running app does not know the new package."]);
q("s81", "What happens to the app state on a hot restart?",
  ["It is lost", "It is kept", "It is saved to a file", "It is sent to the server"],
  ["Right. The app starts again with the new code.", "That is hot reload.", "Flutter does not save it for you.", "No server is involved."]);
q("s81", "What do the slides say about Flutter web?",
  ["It supports hot restart but not hot reload", "It supports hot reload but not hot restart", "It supports neither of the two", "It can only use a full restart"],
  ["Right. Newer Flutter versions did add hot reload for web, but answer by the slides.", "This is swapped.", "Hot restart is supported.", "Hot restart works as well."]);
q("s78", "Which compilation approach makes hot reload possible?",
  ["Just-in-time (JIT)", "Ahead-of-time (AOT)", "Server-side rendering", "Static linking"],
  ["Right. The Dart VM compiles code on the fly.", "AOT compiles everything before the app runs.", "That is a web technique.", "That happens at build time."]);
q("s83", "Why is it useful that hot reload keeps the app state while you design the UI?",
  ["You stay on the same screen with the same data", "The app uses less storage and memory on the device", "The app can be shared with the testers", "You do not have to save the file any more"],
  ["Right. You do not have to click your way back each time.", "Storage is not affected.", "It is only for development.", "Saving is what triggers it."]);

// Tutorial 08
q("t15", "Which command checks your Flutter installation and lists what is missing?",
  ["`flutter doctor`", "`flutter analyze`", "`flutter devices`", "`flutter create`"],
  ["Right. It can also point to unaccepted Android licenses.", "That checks the quality of your code.", "That lists connected devices.", "That makes a new project."]);
q("t29", "What does `flutter analyze` do?",
  ["Static analysis of your Dart code", "Measures how fast the app is running", "Runs all of the tests in `test/`", "Shows which devices are connected"],
  ["Right. You want to see: No issues found.", "Performance is measured with other tools.", "That is `flutter test`.", "That is `flutter devices`."]);
q("t18", "Which command runs the Flutter app in Chrome?",
  ["`flutter run -d chrome`", "`flutter web --open`", "`flutter start chrome`", "`dart run chrome`"],
  ["Right. `-d` picks the target device.", "There is no such command.", "There is no such command.", "That would look for a Dart script."]);
q("t22", "Why does Tutorial 08 change `MyHomePage` into a `StatelessWidget`?",
  ["The page is static and has no changing state", "Stateful widgets cannot use a `Scaffold`", "Stateless widgets can call `setState()`", "The emulator cannot run stateful widgets"],
  ["Right. It is the simpler choice for a static screen.", "Both kinds can use it.", "They cannot.", "It runs both."]);
q("t25", "In Tutorial 08, which widget gives `ItemCard` its tap handler and ripple?",
  ["`InkWell`", "`SnackBar`", "`SizedBox`", "`GridView`"],
  ["Right. It has the `onTap` property.", "That is the message shown after the tap.", "That adds space or sets a size.", "That puts the cards in a grid."]);

// Q&A slides that were still missing
q("s22", "Why is 'single codebase, multiple platforms' so important for modern app development?",
  ["Less development time, consistent design, release everywhere at once", "Each platform team can write its own version in its own language", "The app only has to be tested on one platform before the release", "The app stores skip their review for apps with a single codebase"],
  ["Right. These are the three gains named in the slides.", "That is the native approach, with a codebase per platform.", "You still test on each platform.", "Store policies apply to every app."]);
q("s80", "How does hot reload change the way developers work, compared to compile, run and debug?",
  ["It shortens the feedback loop, so they can try changes at once", "It finds and fixes the errors in the code before they run it", "It removes the need to test the app on a real device", "It makes the released app start faster for its users"],
  ["Right. That helps iterative work and avoids losing focus.", "It only loads your changes. Errors are still yours to fix.", "Testing on devices is still needed.", "It is a development tool and is not in the released app."]);

// Second look at slides with several facts
q("s18", "In the Android architecture diagram, which layer is at the very bottom?",
  ["Linux kernel", "Application framework", "System applications", "Android runtime"],
  ["Right. It holds the drivers and power management.", "That is where your code uses Android's features.", "That is the top layer.", "It sits above the hardware layer, next to the native libraries."]);
q("s19", "In the iOS architecture diagram, which layer is at the top, where your apps live?",
  ["Cocoa Touch", "Core OS", "Core Services", "Media"],
  ["Right. It is the application layer.", "That is near the bottom, above the kernel and drivers.", "That sits below Media.", "That sits right below Cocoa Touch."]);
q("s27", "In the Django and Flutter architecture, what replaces the HTML template from the normal Django flow?",
  ["Serializers that return data such as JSON", "Widgets that Django renders on the server", "A second database made for the phone", "An APK file that is sent on each request"],
  ["Right. Flutter then builds the screen from that data.", "Widgets are drawn by Flutter on the device.", "Both clients use the same database behind Django.", "The app is installed once. Only data is sent."]);
q("s27", "A Flutter app shows data from Django. What is the right order?",
  ["Request, view, model, serializer, response, Flutter", "Request, serializer, template, view, Flutter", "Request, Flutter, model, template, response", "Request, model, APK, view, serializer"],
  ["Right. The view reads the model and the serializer prepares the data.", "The view handles the request first, and no template is needed.", "Flutter is at the end, where the data is shown.", "The APK is not part of a request."]);
q("s20", "Which platforms can Flutter build for, according to the slides?",
  ["Mobile, web, desktop and embedded", "Android and iOS phones only", "Mobile and web, but not desktop", "Any platform that has a browser"],
  ["Right. All from a single codebase.", "It started there but covers more.", "Desktop is supported too.", "Its apps are natively compiled and do not need a browser."]);
q("s34", "What is Dart specialized for, according to the slides?",
  ["Creating user interfaces", "Training machine learning models", "Managing relational databases", "Writing operating system drivers"],
  ["Right. That is why Flutter uses it.", "That is usually done in Python.", "That is the job of SQL.", "That is usually done in C."]);
q("s39", "You write `String name = null;` with null safety enabled. What happens?",
  ["A compile-time error", "It works and `name` is null", "`name` becomes an empty string", "The app crashes when it is opened"],
  ["Right. The type must be `String?` to allow null.", "Only nullable types can hold null.", "Dart does not convert null.", "The error appears earlier, before the app runs."]);
q("s57", "In MVP, how does the presenter communicate with the view?",
  ["Through an interface", "Through data binding", "Through the database", "It never does"],
  ["Right. That lets you test presenter and model alone.", "That is MVVM.", "The model handles data.", "It does, but not directly."]);
q("s64", "Which widget in the slides is an example of a style element?",
  ["`Theme`", "`Padding`", "`GestureDetector`", "`Text`"],
  ["Right. It colors and themes other elements.", "That is a layout element.", "That is an interaction element.", "That is a visual element."]);
q("s66", "What happens when the state of a widget in the tree changes?",
  ["That widget and the affected children are rebuilt", "The whole app is compiled again from the start", "The widget is removed and has to be added again", "The parent widgets above it lose their state"],
  ["Right. The rest of the tree is left alone.", "Rebuilding widgets is not compiling.", "It stays in the tree.", "Parents keep their state."]);
q("s69", "Look at the code. What is the parent of the `Scaffold`?",
  ["`MaterialApp`", "`AppBar`", "`Text`", "`runApp`"],
  ["Right. The `Scaffold` is its `home`.", "`AppBar` is a child of the `Scaffold`.", "`Text` is a child further down.", "That is a function, not a widget."],
  "Widget build(BuildContext context) {\n  return MaterialApp(\n    home: Scaffold(\n      appBar: AppBar(title: Text('My First App')),\n      body: Text('This is my default text!'),\n    ),\n  );\n}");
q("s72", "Which class holds the `_counter` variable of a counter app?",
  ["The class that extends `State`", "The class that extends `StatefulWidget`", "The class that extends `StatelessWidget`", "The `MaterialApp` class"],
  ["Right. Changing data belongs in the State object.", "The widget itself is immutable.", "It cannot hold changing state.", "That sets up the app as a whole."]);
q("s81", "Which one takes the longest, because native Kotlin or Swift code is compiled again?",
  ["Full restart", "Hot restart", "Hot reload", "`setState()`"],
  ["Right. You stop the app and start it again.", "It only reloads Dart code and resets the state.", "It is the fastest of the three.", "That is a rebuild inside the running app."]);
