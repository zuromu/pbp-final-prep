topic(11);

// Navigation design
q("s5", "Why are navigation, networking and integration taught together?",
  ["They cover how users move, how data moves and how systems connect", "They are three parts of the `Navigator` class in the Flutter framework", "They all need the same widget in order to work at all", "They are the three layers of the Android operating system"],
  ["Right. Together they define the flow of an app.", "Only navigation belongs to that class.", "Each uses its own classes.", "The Android layers are something else."]);
q("s7", "Switching between tabs in Instagram is which type of navigation?",
  ["Lateral", "Forward", "Reverse", "Upward"],
  ["Right. The screens are on the same level of hierarchy.", "Opening a post would be forward.", "Pressing back would be reverse.", "Upward means going to the parent screen."]);
q("s11", "A user taps a post in a list to open it. Which type of navigation is this?",
  ["Forward", "Lateral", "Reverse", "Chronological"],
  ["Right. It goes from a parent to a child screen.", "Lateral stays on the same level.", "Reverse goes back.", "That word describes a kind of reverse navigation."]);
q("s9", "What is the likely result of badly designed navigation?",
  ["Users get lost and may stop using the app", "The app no longer compiles on Android", "The backend rejects the user's requests", "The app uses more storage on the phone"],
  ["Right. They cannot find what they need, so they get frustrated.", "It is a design problem, not a build error.", "The backend is not affected.", "Storage is not affected."]);
q("s13", "An app has six top-level destinations. Which component do the slides suggest?",
  ["Navigation drawer", "Bottom navigation bar", "Back button", "Floating action button"],
  ["Right. It fits five or more destinations.", "That fits 3 to 5 destinations.", "That is for reverse navigation.", "That is for one main action."]);
q("s16", "How many top-level destinations suit a bottom navigation bar?",
  ["3 to 5", "1 to 2", "6 to 8", "As many as you like"],
  ["Right. With five or more, a drawer also fits.", "Too few for a bottom bar.", "Use a drawer instead.", "The bar has limited space."]);
q("s15", "When would you NOT use a navigation drawer?",
  ["When there are only a few top-level pages", "When there are more than five destinations", "When the app runs on different screen sizes", "When the app uses Material Design"],
  ["Right. A bottom bar or tabs give faster access.", "That is when a drawer fits well.", "A drawer works across device sizes.", "The drawer is a Material component."]);
q("s18", "Why do bottom navigation bars work well on phones but less on desktop?",
  ["On phones the bottom is easy to reach with a thumb", "Desktop screens cannot show icons or labels at the bottom", "Phones do not support any other kind of menu", "Desktop apps have only one screen in general"],
  ["Right. Desktop uses a mouse and wider layouts.", "They can, it is just not the best fit.", "Phones also have drawers and tabs.", "Desktop apps can have many screens."]);
q("s19", "What are tabs used for?",
  ["Showing two or more peer sets of data", "Showing the steps of a checkout in order", "Going back to the last screen", "Opening the app from a web link"],
  ["Right. They can be used at any level of the hierarchy.", "An ordered flow is forward navigation.", "That is the back button.", "That is a deep link."]);
q("s21", "Which one is a form of forward navigation?",
  ["Moving through the steps of a checkout", "Switching between two tabs on one screen", "Pressing the Up arrow in the app bar", "Pressing the browser's Back button"],
  ["Right. It is movement through a sequence.", "That is lateral.", "That is reverse, going upward.", "That is reverse, in time order."]);
q("s22", "Forward navigation is often built into what?",
  ["The content, such as cards, lists, buttons and links", "The operating system's Back button at the bottom", "The bottom navigation bar of the app only", "The settings screen of the device"],
  ["Right. Lateral navigation has its own components instead.", "That is reverse navigation.", "That is lateral navigation.", "That is not part of the app."]);
q("s25", "Why is navigation inside content often more intuitive than a separate menu?",
  ["Users tap directly on what interests them", "Menus are not allowed in Material Design", "Content loads faster than a menu does", "Menus only work with a keyboard"],
  ["Right. It feels like a natural part of exploring.", "Menus are allowed.", "Speed is not the reason.", "Menus work with touch as well."]);
q("s28", "What is the danger of too many navigation buttons on one screen?",
  ["Cognitive overload", "Memory leaks", "Deep linking", "A stack overflow error"],
  ["Right. Users hesitate because they do not know which one continues the flow.", "This is a design problem, not a memory one.", "That is a useful feature.", "Buttons do not cause that."]);
q("s31", "How does search change the way users experience an app's structure?",
  ["It flattens the hierarchy by letting users skip levels", "It adds one more level at the top of the hierarchy of the app", "It forces users to visit each level in order", "It removes the need to have any child screens"],
  ["Right. More efficient, but with less guided exploration.", "It does the opposite.", "It lets them skip levels.", "The screens still exist."]);
q("s32", "The Back button of a web browser is an example of what?",
  ["Reverse chronological navigation", "Upward hierarchical navigation", "Lateral navigation", "Forward navigation"],
  ["Right. It walks back through recently viewed screens.", "Upward follows the app's hierarchy, not the history.", "That stays on the same level.", "That goes the other way."]);
q("s34", "What does the Up arrow in an app bar do?",
  ["Goes one level up in the app's hierarchy", "Goes to the last screen that was viewed, in any app", "Scrolls the list back to the top", "Opens the navigation drawer"],
  ["Right, until the top-level screen is reached.", "That is reverse chronological. Up follows the hierarchy of one app.", "It is not about scrolling.", "That is the menu icon."]);
q("s34", "Which screens should have upward navigation?",
  ["All child screens", "Only the home screen", "Only the login screen", "Only screens with forms"],
  ["Right, following platform guidance.", "The home screen has no level above it.", "The rule is for all child screens.", "The rule is for all child screens."]);

// Navigator and routes
q("s37", "What is a deep link?",
  ["A link that opens a specific page inside an app", "A link that is hidden deep inside a web page", "A link between two widgets in the widget tree", "A link that downloads the app's source code"],
  ["Right. It sends users directly to an app instead of a website or store.", "It is about where the link leads.", "That is a parent and child relation.", "It opens the app, it does not share code."]);
q("s39", "How do deep links improve engagement?",
  ["They take users straight to relevant content", "They let the app start quickly without any network", "They hide the app from other users", "They add more steps before the content"],
  ["Right. Less friction, better retention and conversion.", "They do not affect the network.", "They do the opposite.", "They remove steps."]);
q("s40", "What are screens and pages called in Flutter?",
  ["Routes", "Activities", "ViewControllers", "Templates"],
  ["Right. A route is just a widget.", "That is the Android word.", "That is the iOS word.", "That is the Django word."]);
q("s40", "A Flutter route is equivalent to what in Android and iOS?",
  ["An Activity in Android and a ViewController in iOS", "A ViewController in Android and an Activity in iOS", "A Fragment in Android and a Storyboard in iOS", "A Service in Android and a Delegate in iOS"],
  ["Right. All three words mean one full screen of the app.", "This is swapped.", "Not the terms in the slides.", "Not the terms in the slides."]);
q("s41", "An app has complex deep linking needs. What do the slides say to use?",
  ["`Router` in addition to `Navigator`", "Only `Navigator.push()`", "Only `TabController`", "`Overlay` in place of `Navigator`"],
  ["Right. Small apps without such needs can use just `Navigator`.", "That fits small apps.", "That is for tabs.", "The Navigator uses the Overlay, it is not a replacement."]);
q("s42", "In the navigation layer, what does the `Navigator` do?",
  ["Manages the routes and the screen history", "Draws the app bar at the top of a page", "Sends HTTP requests to the backend", "Stores the theme colors of the app"],
  ["Right. It is the route manager.", "That is `AppBar`.", "That is the `http` package.", "That is `ThemeData`."]);
q("s42", "What does the `Overlay` do in the navigation layer?",
  ["Lets widgets appear on top of other widgets", "Keeps the login token of the current user", "Checks whether a route name is spelled right", "Saves the navigation history to a file"],
  ["Right. The Navigator uses it to show the routes.", "That is not a navigation task.", "It does not check names.", "History is kept in the Navigator's stack."]);
q("s43", "Which data structure does Flutter's Navigator use?",
  ["A stack (last in, first out)", "A queue (first in, first out)", "A binary tree", "A hash table"],
  ["Right. The top element is the visible screen.", "Then pop would remove the oldest screen.", "The widget tree is a tree, the history is not.", "Order matters here."]);
q("s43", "The stack from bottom to top is Home, List, Detail. Which screen does the user see?",
  ["Detail", "Home", "List", "All three"],
  ["Right. The top of the stack is visible.", "Home is at the bottom.", "List is under Detail.", "Only the top one is shown."]);
q("s44", "The stack is Home, List, Detail. The app calls `Navigator.pop(context)` once. What is visible now?",
  ["List", "Home", "Detail", "Nothing"],
  ["Right. Detail was on top, so it is removed.", "That needs two pops.", "It was just removed.", "Two screens are left."]);
q("s45", "You push a DetailScreen on top of the HomeScreen. What happens to HomeScreen's state?",
  ["It stays, since HomeScreen is still in the widget tree", "It is deleted and has to be loaded again after a pop", "It is copied into the State object of DetailScreen", "It is sent to the server until the user comes back"],
  ["Right. It is still there when you go back.", "Push does not remove the old screen.", "Each screen keeps its own state.", "Nothing is sent anywhere."]);
q("s46", "Which code opens `SecondRoute` on top of the current screen?",
  ["`Navigator.push(context, MaterialPageRoute(builder: (context) => const SecondRoute()))`", "`Navigator.pop(context, MaterialPageRoute(builder: (context) => const SecondRoute()))`", "`Navigator.open(context, const SecondRoute())`", "`MaterialPageRoute.push(const SecondRoute())`"],
  ["Right. `push()` takes the context and a route.", "`pop()` removes a screen.", "There is no `open()` method.", "`push()` is called on the Navigator."]);
q("s46", "What does `MaterialPageRoute` add to a plain route?",
  ["Transition animations in Material Design style", "Automatic login before the page is opened", "A cache that keeps the page available offline", "An entry for the page in the navigation drawer"],
  ["Right. It is a subclass of `Route`.", "Login checks are your own code.", "It does not store anything offline.", "You add drawer items yourself."]);
q("s49", "What does `pushReplacement()` do?",
  ["Replaces the current route with a new one", "Adds a new route and keeps the current one", "Removes all routes and adds nothing", "Removes the current route only"],
  ["Right. The old route is disposed once the new one has finished animating in.", "That is `push()`.", "No method in the slides does this.", "That is `pop()`."]);
q("s49", "After logout you want to open the login page and remove all earlier screens. Which method?",
  ["`pushAndRemoveUntil()`", "`pushReplacement()`", "`popUntil()`", "`pushNamed()`"],
  ["Right. It pushes a route and removes the previous ones until the condition is true.", "That only replaces the top screen. Older ones stay below.", "That removes screens, but does not open the login page.", "That adds a screen and removes nothing."]);
q("s49", "What does `popUntil()` do?",
  ["Pops again and again until the condition is true", "Pops exactly one route after some waiting time", "Pushes routes until the stack is completely full", "Pops the routes and then pushes a new one"],
  ["Right. The condition is called a predicate.", "There is no timer.", "It removes, it does not add.", "That is closer to `pushAndRemoveUntil()`."]);
q("s51", "What is an anonymous route?",
  ["A route defined inline when calling `Navigator.push()`", "A route for users who have not logged in", "A route defined by name in `MaterialApp`", "A route that is shown without being added to the stack"],
  ["Right. It is simple and quick.", "It has nothing to do with login.", "That is a named route.", "It goes on the stack like any other."]);
q("s52", "Where are named routes defined?",
  ["In the `routes` property of `MaterialApp`", "In the `dependencies` of `pubspec.yaml`", "In the `children` list of a `Column`", "In the `urls.py` file of Django"],
  ["Right. Each name maps to a builder function.", "That lists packages.", "That lists widgets in a layout.", "Those are backend URLs."]);
q("s52", "How do you go to the named route `/second`?",
  ["`Navigator.pushNamed(context, '/second')`", "`Navigator.push(context, '/second')`", "`Navigator.popNamed('/second')`", "`MaterialApp.open('/second')`"],
  ["Right. The name must match a key in the `routes` map.", "`push()` needs a Route object, not a string.", "That method does not exist.", "That method does not exist."]);
q("s52", "What does `initialRoute: '/'` set?",
  ["The first screen when the app starts", "The screen that opens after an error", "The only screen that can be popped", "The base URL of the backend API"],
  ["Right. The name must be in the `routes` map.", "It is about the start of the app.", "It does not limit `pop()`.", "It has nothing to do with the backend."]);
q("s53", "What two ways to pass data between screens do the slides give?",
  ["The constructor, or `arguments` with named routes", "The `pubspec.yaml`, or a global database table", "The `AppBar` title, or the route's animation", "The `Overlay`, or the Android manifest file"],
  ["Right. The constructor is simple and typed. `arguments` fits named routes.", "That file is for project setup.", "Neither of these carries data.", "Neither is used for passing data."]);
q("s57", "How does the receiving screen read data sent with `arguments`?",
  ["`ModalRoute.of(context)?.settings.arguments`", "`Navigator.of(context).getData()`", "`ModalRoute.of(context)?.builder.arguments`", "`MediaQuery.of(context).arguments`"],
  ["Right. You then cast it to the type you expect.", "This method does not exist.", "The data is in `settings`, not in a builder.", "`MediaQuery` holds screen information."]);
q("s56", "When does passing data through the constructor become less practical?",
  ["When many screens need the same data", "When there is only one String to pass", "When the app has just two screens", "When the receiving screen is stateless"],
  ["Right. Then route arguments or state management help.", "That is the easy case.", "That is the easy case.", "Stateless screens can take constructor data."]);
q("s59", "How do route arguments help in large apps?",
  ["Data passing stays consistent and in one place", "The app needs fewer screens than before", "Data is checked by the Django backend before use", "Each screen loads without any animation"],
  ["Right. Less duplication and fewer hard-coded dependencies.", "The number of screens stays the same.", "It happens fully inside the app.", "Animations come from the route type."]);
q("s73", "What does a route generator function do?",
  ["Creates and returns a route based on its name", "Creates the Django URLs for each of the screens", "Draws a map of the app for the users to follow", "Deletes the routes that have not been used"],
  ["Right. It is listed as a best practice.", "It only deals with Flutter screens.", "Not a visual feature.", "It creates routes."]);
q("s73", "What is nested routing useful for?",
  ["Several navigators that each keep their own stack", "Opening two apps next to each other on a tablet", "Passing a JSON object inside of another one", "Putting a `Column` inside of a `Row` widget"],
  ["Right. Each part can keep its own state while you navigate inside it.", "That is an operating system feature.", "That is nested JSON.", "That is nested layout."]);
q("s75", "Why combine routing with state management in larger apps?",
  ["Navigation and data stay consistent with each other", "It is the only way to call `Navigator.push()` in a widget", "The app no longer needs a backend for its data", "It makes each route load in a separate process"],
  ["Right. When state changes, the screens follow. Examples are Provider, Riverpod and Bloc.", "`push()` works without it.", "Data still comes from somewhere.", "It does not change processes."]);

// Tabs
q("s78", "What is the job of a `TabController`?",
  ["Keeps the selected tab and its content in sync", "Loads the content of each tab from the server", "Chooses the colors and icons of the tabs", "Closes the tabs that have not been used"],
  ["Right. Tap a tab and the matching content shows.", "You write the loading code yourself.", "That is styling.", "Tabs are not closed."]);
q("s78", "What is the simplest way to get a `TabController`?",
  ["Use `DefaultTabController`", "Use `Navigator.pushNamed()`", "Use `GlobalKey<TabState>`", "Use `TabBarView.create()`"],
  ["Right. It makes one available to all widgets below it.", "That opens a route.", "That is not how it is done.", "That does not exist."]);
q("s80", "Which widget shows the content of the selected tab?",
  ["`TabBarView`", "`TabBar`", "`TabController`", "`AppBar`"],
  ["Right. The order of its children must match the tabs.", "That shows the row of tabs.", "That keeps tabs and content in sync, but shows nothing.", "In the example it only holds the `TabBar`."]);
q("s80", "Tab 2 shows the content that belongs to tab 3. What is the likely cause?",
  ["The children of `TabBarView` are in the wrong order", "The `length` of the controller is set to three", "The tabs were created with `DefaultTabController`", "The app was started with a hot restart"],
  ["Right. They must match the order in `TabBar`.", "That is correct for three tabs.", "That is the simplest correct way.", "A restart does not change the order."]);
q("s82", "Why can tabs help in apps with a lot of data?",
  ["Users switch between data sets quickly on one page", "The app deletes the data that is not being shown", "Each tab opens in a new window of the browser", "The data in a tab is always smaller than a list"],
  ["Right. It saves time and mental effort.", "Data is not deleted.", "They stay on the same screen.", "The size of the data does not change."]);

// Async
q("s67", "Why is asynchronous programming important for networking in an app?",
  ["The app stays responsive while it waits for data", "The server replies faster to async requests", "The request does not need the internet any more", "The data is encrypted while it is being sent"],
  ["Right. Otherwise it would freeze.", "The server does not know the difference.", "A network is still needed.", "That is the job of HTTPS."]);
q("s87", "What would happen if all network calls in a Flutter app were synchronous?",
  ["The app would freeze while waiting", "The app would use fewer requests", "The app would not compile any more", "The app would work fully offline"],
  ["Right. A bad user experience.", "The number of requests is the same.", "It is a runtime problem.", "It would still need the network."]);
q("s88", "Which of these is NOT listed as a common asynchronous operation?",
  ["Updating a variable in memory", "Fetching data over a network", "Writing to a database", "Reading data from a file"],
  ["Right. That finishes at once, so there is nothing to wait for.", "This is on the list.", "This is on the list.", "This is on the list."]);
q("s89", "What does a `Future` represent in Dart?",
  ["The result of an asynchronous operation", "A widget that is shown after a short delay", "A variable that can never be null", "A date and time in the calendar"],
  ["Right. The value may arrive later.", "It is not a widget.", "That is about null safety.", "That is `DateTime`."]);
q("s89", "What two states can a future have?",
  ["Uncompleted or completed", "Open or closed", "True or false", "Subscribed or cancelled"],
  ["Right. It completes with a value or with an error.", "Not the terms used for futures.", "A future is not a boolean.", "Not the terms used for futures."]);
q("s89", "An asynchronous operation fails. What happens to its future?",
  ["It completes with an error", "It stays uncompleted forever", "It completes with the value 0", "It starts again by itself"],
  ["Right. Catch it with `try` and `catch`.", "A failure also completes it.", "There is no default value.", "You have to retry in your own code."]);
q("s90", "Where can you use the `await` keyword?",
  ["Only inside `async` functions", "Only inside `build()` methods", "Only in the `main()` function", "In any function in your code"],
  ["Right. You mark the function with `async` before its body.", "`build()` is not async.", "`main()` can be async, but so can others.", "Without `async` you get an error."]);
q("s90", "When does an `async` function stop running synchronously?",
  ["At the first `await`", "At its very first line", "At its `return` statement", "At the first `print()` call"],
  ["Right. Everything before that runs immediately.", "The first lines run synchronously.", "It pauses earlier if there is an `await`.", "`print()` does not pause the function."]);
q("s91", "What is printed first?",
  ["`Awaiting user order...`", "`Your order is: Large Latte`", "`Large Latte`", "Nothing for 4 seconds"],
  ["Right. Code before the first `await` runs at once.", "This comes after the 4 second wait.", "It is only printed inside the second message.", "The first print does not wait."],
  "Future<void> printOrderMessage() async {\n  print('Awaiting user order...');\n  var order = await fetchUserOrder();\n  print('Your order is: $order');\n}\n\nFuture<String> fetchUserOrder() {\n  return Future.delayed(\n    const Duration(seconds: 4), () => 'Large Latte');\n}\n\nvoid main() => printOrderMessage();");
q("s65", "Which built-in widget updates the UI when async data arrives?",
  ["`FutureBuilder`", "`ListTile`", "`GestureDetector`", "`Expanded`"],
  ["Right. The slides recommend it to keep the UI responsive.", "That shows a row of text.", "That handles gestures.", "That fills space in a row or column."]);

// HTTP and JSON
q("s93", "Which command adds the http package to a Flutter project?",
  ["`flutter pub add http`", "`flutter install http`", "`pip install http`", "`flutter create http`"],
  ["Right. You can also edit `pubspec.yaml` by hand.", "That installs your app on a device.", "That is for Python.", "That makes a new project."]);
q("s93", "What must you add to `AndroidManifest.xml` to make network requests?",
  ["The `INTERNET` permission", "The `http` package version", "The URL of your Django server", "The `dart:convert` import"],
  ["Right. `android.permission.INTERNET`.", "That goes in `pubspec.yaml`.", "That goes in your Dart code.", "That goes in a Dart file."]);
q("s97", "Why is JSON often preferred over XML in mobile apps?",
  ["It is lighter, quick to parse and fits Dart maps", "It is the only format that HTTP is able to send", "It is encrypted, while XML is only plain text", "It can hold functions as well as plain data"],
  ["Right. It maps straight to `Map<String, dynamic>`.", "HTTP can send any format.", "JSON is plain text too.", "JSON only holds data."]);
q("s95", "Which JSON strategy do the slides suggest for a small project?",
  ["Manual serialization with `dart:convert`", "Code generation with `json_serializable`", "Saving the JSON in a `.txt` file", "Converting the JSON to XML first"],
  ["Right. Code generation is for medium to large projects.", "Better for medium and large projects.", "That does not parse it.", "That adds work for nothing."]);
q("s103", "What does `json_serializable` do?",
  ["Generates the JSON conversion code for you", "Checks if the backend returns valid JSON", "Makes JSON smaller before it is sent", "Shows JSON data in a nicely styled list"],
  ["Right. It is a source code generator.", "It works on your classes, not on the server.", "It does not compress.", "It has no UI."]);
q("s99", "What does `jsonDecode()` return for a JSON object?",
  ["`Map<String, dynamic>`", "`Map<String, String>`", "`String`", "`Future<Response>`"],
  ["Right. The value types are only known at runtime.", "Values can be numbers, lists or booleans too, so the type is `dynamic`.", "The input is a string, the output is not.", "That is what `http.get()` returns."]);
q("s99", "In a model class, what is `fromJson()` for?",
  ["Building an object from a map", "Turning an object into a map", "Sending an object to the server", "Reading a file from the phone"],
  ["Right. `toJson()` goes the other way.", "That is `toJson()`.", "That is an HTTP request.", "It works on a map, not a file."]);
q("s99", "Why put `fromJson` and `toJson` in a model class instead of decoding inline?",
  ["Fields get real types instead of `dynamic`", "The JSON from the server takes up less space", "The app no longer needs `jsonDecode()`", "The backend can read the Dart class"],
  ["Right. Inline decoding hides the types until runtime.", "Speed of the network is the same.", "You still decode the string first.", "The backend only sees JSON."]);
q("s104", "What is the purpose of `Uri.parse(url)` here?",
  ["It turns the string into a `Uri` for the request", "It checks if the server is online right now", "It converts the response body into a Dart map object", "It adds the auth token to the request"],
  ["Right. `http.get()` expects a `Uri`, not a string.", "No request is sent at this point.", "That is `jsonDecode()`.", "Tokens go in the headers."],
  "final response = await http.get(Uri.parse(url));");
q("s107", "Why is error handling crucial when fetching data?",
  ["Requests can fail, and the app must recover well", "Dart does not compile network code without a `try` block", "The server only answers to safe requests", "Errors make the next request faster"],
  ["Right. Bad connection, server problems or broken data.", "It compiles, it just may crash.", "The server does not know about your code.", "They do not."]);
q("s105", "The Django view works, but a Flutter web app is blocked when it calls it. What do the slides remind you to set up?",
  ["CORS headers", "A named route", "A `TabController`", "Hot reload"],
  ["Right. They point to the `django-cors-headers` package.", "That is Flutter navigation.", "That is for tabs.", "That is a development tool."]);

// Tutorial 10
q("t11", "Why does Tutorial 10 create the future in `initState()` and not in `build()`?",
  ["So the request is not sent on every rebuild", "Since `build()` cannot contain any widgets", "So the request is sent before the app starts", "Since `initState()` runs on the server"],
  ["Right. `build()` can run many times.", "`build()` is made of widgets.", "The app is already running then.", "It runs on the device."]);
q("t6", "From the Android emulator, how do you reach Django running on your computer?",
  ["`http://10.0.2.2:8000`", "`http://localhost:8000`", "`http://127.0.0.1:8000`", "`http://0.0.0.0:8000`"],
  ["Right. Inside the emulator, localhost is the emulator itself.", "That points to the emulator itself.", "Same as localhost, the emulator itself.", "That is an address for a server to listen on."]);
q("t8", "What does `FieldRename.snake` do in Tutorial 10's model?",
  ["Maps `techStack` in Dart to `tech_stack` in JSON", "Renames the Dart file to use lowercase letters", "Translates the field names into Indonesian", "Removes all of the fields that are empty"],
  ["Right. Dart uses camelCase, the API uses snake_case.", "It works on JSON keys, not on files.", "It only changes the style of the name.", "It does not remove fields."]);
q("t6", "In Tutorial 10, what is the `provider` package used for?",
  ["Sharing objects such as login state with the widget tree", "Sending HTTP requests to the Django backend", "Generating the `fromJson` and `toJson` code for the models", "Building the APK in GitHub Actions"],
  ["Right. Widgets below can then read them.", "That is `http`.", "That is `json_serializable` with `build_runner`.", "That is the CI/CD workflow."]);
q("t14", "In `AuthState`, what does `notifyListeners()` do?",
  ["Tells listening widgets that the state changed", "Saves the new token to the storage of the phone", "Emails the user about the new login", "Logs the user out of all devices"],
  ["Right. It comes from `ChangeNotifier`.", "The tutorial keeps the token in memory only.", "Nothing is emailed.", "It only announces a change."]);

// Q&A slide that was still missing
q("s72", "How does routing contribute to the usability of an app?",
  ["It gives consistency and flow between related pages", "It makes the text on each page easier to read", "It lowers the number of pages the app needs", "It checks the user's input before a page opens"],
  ["Right. Users move easily and understand how pages relate.", "That is typography and layout.", "The number of pages stays the same.", "That is form validation."]);

// Second look at slides with several facts
q("s12", "Which three components can provide lateral navigation?",
  ["Navigation drawer, bottom navigation bar, tabs", "Back button, Up arrow, browser history", "Cards, links, buttons inside the content", "Search bar, deep link, splash screen"],
  ["Right. They suit apps with two or more top-level destinations.", "Those are for reverse navigation.", "Those are for forward navigation.", "Search and deep links jump to content."]);
q("s35", "On iOS, where does a user find upward navigation?",
  ["The back button in the iOS navigation bar", "The Up arrow in a Material app bar", "The Back button of the operating system", "The floating button at the bottom"],
  ["Right. Android and web use the Up action instead.", "That is for Android and web apps.", "That is Android's system Back button.", "That is for a main action."]);
q("s33", "In Android, the Back button in the system navigation bar takes the user where?",
  ["To the screen that was viewed before", "To the parent screen in the hierarchy", "To the home screen of the app", "To the first tab of the app"],
  ["Right. It follows recent history in reverse.", "That is the Up action.", "Only if that was the previous screen.", "Only if that was the previous screen."]);
q("s47", "What happens when the user taps this button?",
  ["`SecondRoute` opens on top of the current screen", "`SecondRoute` replaces the current screen for good", "The current screen closes and nothing new opens", "The app shows an error, since no name was given"],
  ["Right. The first screen stays below it on the stack.", "That would be `pushReplacement()`.", "That would be `pop()`.", "Anonymous routes do not need a name."],
  "onPressed: () {\n  Navigator.push(\n    context,\n    MaterialPageRoute(builder: (context) => const SecondRoute()),\n  );\n}");
q("s50", "What are the two primary ways to define routes in Flutter, according to the slides?",
  ["Anonymous routes and named routes", "Static routes and dynamic routes", "Lateral routes and forward routes", "Stateless routes and stateful routes"],
  ["Right. Inline with `push()`, or by name in `MaterialApp`.", "Not the terms in the slides.", "Those are navigation directions.", "Those words describe widgets."]);
q("s54", "How does `SecondScreen` receive the text here?",
  ["As a constructor parameter", "Through `ModalRoute` settings", "From a global variable", "From the previous screen's state"],
  ["Right. It stores it in a final field and uses it in `build()`.", "That is for `arguments` with named routes.", "Nothing global is used.", "The value is handed over, not read from the other screen."],
  "Navigator.push(\n  context,\n  MaterialPageRoute(\n    builder: (context) => SecondScreen(data: 'Hello from First Screen'),\n  ),\n);");
q("s62", "Which route class gives an iOS-style transition?",
  ["`CupertinoPageRoute`", "`MaterialPageRoute`", "`NamedPageRoute`", "`DefaultTabController`"],
  ["Right. Platform-specific routes bring their own animation.", "That follows Material Design.", "This class does not exist.", "That is for tabs."]);
q("s69", "You open a new page with the Navigator. What happens on the stack?",
  ["The page is pushed on top and becomes the active route", "The page is added at the bottom and waits for its turn", "All other pages are removed to make room for the page", "The page is swapped with the first one in the stack"],
  ["Right. Last in, first out.", "New routes go on top.", "The old ones stay below.", "The first page stays where it is."]);
q("s77", "What are the three steps to create tabs in the slides?",
  ["Create a `TabController`, the tabs, and the content for each", "Create a route, push it, and pop it again for each tab", "Create a form, a key, and a validator for each of the tabs", "Create a drawer, a list, and an icon for each of the tabs"],
  ["Right.", "That is screen navigation.", "That is form validation.", "That is a navigation drawer."]);
q("s79", "What number belongs in `length` here?",
  ["3", "2", "1", "4"],
  ["Right. It must equal the number of tabs.", "One tab would be left without a place.", "There are more tabs than that.", "There is no fourth tab."],
  "DefaultTabController(\n  length: ?,\n  child: Scaffold(\n    appBar: AppBar(\n      bottom: const TabBar(tabs: [\n        Tab(icon: Icon(Icons.directions_car)),\n        Tab(icon: Icon(Icons.directions_transit)),\n        Tab(icon: Icon(Icons.directions_bike)),\n      ]),\n    ),\n  ),\n);");
q("s85", "What can the user do during an asynchronous call?",
  ["Keep using the page while the data loads", "Only wait until the whole page is reloaded", "Only scroll, since all buttons are locked", "Nothing, since the screen is frozen"],
  ["Right. That is the main difference from a synchronous call.", "That is the synchronous way.", "The app itself does not lock anything.", "That would happen with a synchronous call."]);
q("s88", "Which technique from web development do the slides compare with async requests in Dart?",
  ["AJAX", "CSS grid", "Session cookies", "Django templates"],
  ["Right. Both let the program go on while it waits.", "That is for layout.", "Those identify a logged-in user.", "Those render HTML on the server."]);
q("s90", "Which line declares an async function correctly?",
  ["`Future<void> main() async { }`", "`async Future<void> main() { }`", "`Future<void> await main() { }`", "`void async main() { }`"],
  ["Right. `async` goes before the function body.", "`async` does not go in front.", "`await` is used inside the body.", "`async` comes after the parentheses."]);
q("s94", "On which platforms does the `http` package work, according to the slides?",
  ["Android, iOS and the web", "Android only", "Android and iOS, not the web", "The web only"],
  ["Right. It is cross-platform.", "It is not limited to Android.", "The web is supported too.", "Mobile is supported too."]);
q("s98", "Which import gives you `jsonDecode()` without an extra package?",
  ["`import 'dart:convert';`", "`import 'dart:async';`", "`import 'package:http/http.dart';`", "`import 'dart:json';`"],
  ["Right. It is built into Dart.", "That is about futures and streams.", "That sends requests. It does not decode JSON.", "There is no such library any more."]);
q("s100", "What does this print?",
  ["`Hello, John Smith!`", "`Hello, user['name']!`", "`Hello, null!`", "`Hello, john@example.com!`"],
  ["Right. The key `name` is read from the map.", "`${...}` inserts the value, not the code.", "The key exists in the JSON.", "That is the value of `email`."],
  "String jsonString =\n    '{\"name\": \"John Smith\", \"email\": \"john@example.com\"}';\nMap<String, dynamic> user = jsonDecode(jsonString);\nprint('Hello, ${user['name']}!');");
q("s101", "What is the output of `toJson()` for `User('Ana', 'a@ui.ac.id')`?",
  ["A map with the keys `name` and `email`", "A new `User` object with the same values", "A list with two strings and no keys", "A `Response` object with status 200"],
  ["Right. `jsonEncode()` can then turn the map into text.", "Building an object is the job of `fromJson`.", "The keys are included.", "No request is sent."],
  "Map<String, dynamic> toJson() => {\n  'name': name,\n  'email': email,\n};");

// Same ideas as the December 2024 exam, with new examples
q("s90*", "There is no `await` before `loadName()`. What does this print?",
  ["`Hello Instance of 'Future<String>'`", "`Hello Sari`, after waiting for two seconds", "`Hello Sari`, right away without any waiting", "`Hello null`, because the name is not there yet"],
  ["Right. Without `await` you get the future itself, not the value inside it. Some tools print `_Future<String>`.", "That is what happens with `await loadName()`.", "The value only exists after two seconds.", "The variable holds a future, so it is not null."],
  "Future<String> loadName() {\n  return Future.delayed(Duration(seconds: 2), () => 'Sari');\n}\n\nvoid main() async {\n  var name = loadName();\n  print('Hello $name');\n}");
q("s91*", "In what order are the lines printed?",
  ["start, end, 1, 2", "start, 1, 2, end", "1, 2, start, end", "start, 1, end, 2"],
  ["Right. The delayed prints are only planned. The program continues right away.", "Nothing waits for the timers, because there is no `await`.", "The timers need at least one second, so `start` comes first.", "`end` does not wait for the first timer either."],
  "void main() {\n  print('start');\n  for (var i = 1; i <= 2; i++) {\n    Future.delayed(Duration(seconds: i), () => print(i));\n  }\n  print('end');\n}");
q("s90*", "Which words fill the two gaps?",
  ["`async` and `await`", "`await` and `async`", "`Future` and `async`", "`async` and `Future`"],
  ["Right. `async` marks the function, `await` waits for the result inside it.", "This is the wrong way around.", "`Future` is a return type and cannot stand there.", "`Future` is a type. Waiting for it is done with `await`."],
  "ElevatedButton(\n  onPressed: () __1__ {\n    final text = __2__ loadText();\n    print(text);\n  },\n  child: Text('Load'),\n)");
q("s65*", "Which statement about `FutureBuilder` is correct?",
  ["Its builder can show something different for each status", "It freezes the interface until the future has finished", "It only shows a widget when the future is successful", "It sends the same request again after every single tap"],
  ["Right. You can show a loading circle, an error or the data.", "The rest of the app keeps working while it waits.", "It also builds while waiting and when there is an error.", "It listens to the future you give it. It knows nothing about taps."]);
q("t12*", "In this builder, when does the user see the loading circle?",
  ["While the future is still running", "When the future ends with an error", "When the list of projects is empty", "Each time the user scrolls the list"],
  ["Right. `waiting` means there is no result yet.", "That is checked with `snapshot.hasError`.", "The future is finished then, only with zero projects.", "Scrolling does not change the state of the future."],
  "builder: (context, snapshot) {\n  if (snapshot.connectionState == ConnectionState.waiting) {\n    return const Center(child: CircularProgressIndicator());\n  }\n  ...\n}");
q("s104*", "Which number belongs in place of `???` so that the normal successful answer is accepted?",
  ["200", "301", "404", "502"],
  ["Right. 200 OK means the GET request worked.", "301 means the address has moved permanently.", "404 means the resource was not found.", "502 means a server in between got a bad answer."],
  "final response = await http.get(url);\nif (response.statusCode == ???) {\n  return Book.fromJson(jsonDecode(response.body));\n} else {\n  throw Exception('Could not load the book');\n}");
q("s44*", "You close `EditPage` and want to send the text `Saved` back to the page before it. Which call?",
  ["`Navigator.pop(context, 'Saved')`", "`Navigator.push(context, 'Saved')`", "`Navigator.pop(context)`", "`Navigator.pushNamed(context, 'Saved')`"],
  ["Right. The second argument of `pop` is the result for the previous page.", "`push` opens a page and needs a route, not a text.", "This goes back, but without any data.", "This tries to open a route that is named Saved."]);
q("s44*", "`HomePage` opens `EditPage`, which later calls `Navigator.pop(context, 'Saved')`. How does `HomePage` get the text?",
  ["By using `await` on its `Navigator.push()` call", "By reading `ModalRoute.of(context)` after the tap", "By calling `Navigator.pop()` a second time itself", "By giving `EditPage` the name of the result first"],
  ["Right. `push` returns a future that completes with the value given to `pop`.", "That is for arguments sent to a page, not results that come back.", "This would close `HomePage` too.", "There is no such step."]);
q("s49*", "After login the user goes to the home page, and Back must not lead to the login page. Which method?",
  ["`Navigator.pushReplacement`", "`Navigator.push`", "`Navigator.pop`", "`Navigator.canPop`"],
  ["Right. The login page is replaced, so it is no longer on the stack.", "The login page would stay under the home page.", "This closes the login page without opening the home page.", "This only tells you if there is a page to go back to."]);
q("s46*", "The details page should open on top of the current page, which stays on the stack. What belongs in the three gaps?",
  ["`onTap`, `push`, `MaterialPageRoute`", "`onTap`, `pop`, `MaterialPageRoute`", "`onTap`, `pushReplacement`, `MaterialApp`", "`builder`, `push`, `MaterialApp`"],
  ["Right. `push` adds a page, and the route builds it.", "`pop` removes the current page.", "`pushReplacement` would remove the current page from the stack.", "The tap is handled by `onTap`, and a route is needed, not an app."],
  "__1__: () {\n  Navigator.__2__(\n    context,\n    __3__(builder: (context) => const DetailsPage()),\n  );\n},");
q("s93*", "A Flutter app loads its data fine in the browser. On a real Android phone, every request fails. What is the most likely cause?",
  ["The Android app has no `INTERNET` permission", "The `http` package is not in `pubspec.yaml`", "The debug banner is still turned on", "The app was made with a `StatelessWidget`"],
  ["Right. Android needs it in `AndroidManifest.xml`. A browser does not.", "Then it would not have worked in the browser either.", "The banner is only a label in the corner.", "The type of widget does not block network requests."]);
q("t7*", "Where does the code made by `json_serializable` end up?",
  ["In a new `.g.dart` file that the model links with `part`", "In the model file itself, replacing the code you wrote", "In `pubspec.yaml`, under the dev dependencies section", "In `main.dart`, just above the call to `runApp()`"],
  ["Right. For `project.dart` you write `part 'project.g.dart';`.", "Your own file is never overwritten.", "Only the package names go there.", "The generator does not touch `main.dart`."]);
q("t20*", "Which command creates the `.g.dart` files in Tutorial 10?",
  ["`dart run build_runner build`", "`flutter build apk --release`", "`flutter pub add json_serializable`", "`dart format build_runner`"],
  ["Right. It looks for annotated classes and writes the code for them.", "This makes an installable Android app.", "This only adds the package to the project.", "This only changes how code is laid out."]);
q("t20*", "In the Tutorial 10 workflow, what does `needs: build` on the `build_apk` job do?",
  ["It starts the job only after `build` has succeeded", "It installs a package that has the name `build`", "It runs both jobs at exactly the same moment", "It deletes the old APK before making a new one"],
  ["Right. No APK is made when the checks fail.", "`needs` is about the order of jobs, not packages.", "Without `needs` they would run side by side.", "It does not delete anything."]);
q("t20*", "When does this GitHub Actions workflow run?",
  ["On a push to `main` and on every pull request", "On a push to any branch, but not on pull requests", "Only when someone starts it by hand on GitHub", "Once a day, at the time set in the repository"],
  ["Right. `on` lists the events that start the workflow.", "`branches: [main]` limits pushes to `main`, and pull requests are listed too.", "That would need `workflow_dispatch`.", "That would need `schedule`."],
  "on:\n  push:\n    branches: [main]\n  pull_request:");
q("s101*", "Which words fill the gaps in this model class?",
  ["`factory` and `dynamic`", "`final` and `String`", "`static` and `Object`", "`const` and `int`"],
  ["Right. A factory constructor can return an object built from the map, and the values have different types.", "`final` cannot start a constructor, and not every value is a `String`.", "A named constructor cannot be `static`.", "The values are a text and a number, so `int` does not fit all."],
  "class Band {\n  final String name;\n  final int founded;\n  Band({required this.name, required this.founded});\n\n  __1__ Band.fromJson(Map<String, __2__> json) =>\n      Band(name: json['name'], founded: json['founded']);\n}");
q("s99*", "In the JSON, `members` is a list of names. Which field type fits in the model class?",
  ["`List<String>`", "`Map<String, String>`", "`String`", "`List<int>`"],
  ["Right. Square brackets are a list, and every item is a text.", "A map has keys and uses curly brackets.", "One `String` can hold only one name.", "The items are texts, not numbers."],
  "{\n  \"name\": \"The Kernels\",\n  \"founded\": 2019,\n  \"members\": [\"Ayu\", \"Bima\", \"Citra\"]\n}");
q("s104*", "Which statements about this code are true?\n1. The request is sent when the button is pressed.\n2. The title and price are sent as JSON.\n3. The code downloads a list of all books.",
  ["1 and 2", "1 and 3", "2 and 3", "1, 2 and 3"],
  ["Right. It sends one new book with POST. Nothing here asks for a list.", "Statement 3 is false. This is a POST that sends data.", "Statement 3 is false, and the request does start with the button.", "Statement 3 is false. This is a POST that sends data."],
  "onPressed: () async {\n  final response = await http.post(\n    Uri.parse('$baseUrl/books/'),\n    headers: {'Content-Type': 'application/json'},\n    body: jsonEncode({'title': title, 'price': price}),\n  );\n}");
