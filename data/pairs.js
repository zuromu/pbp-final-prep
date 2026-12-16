pair(8, "Authentication", "Permission",
  ["Who are you?", "Sets `request.user`", "Runs first on each request", "Alice's identity is known"],
  ["What may you do?", "`IsAuthenticated`", "Alice may not delete Bob's product", "Runs after identity is resolved"]);
pair(8, "Serialization", "Deserialization",
  ["Model instance to JSON", "Outbound", "QuerySet becomes a list of dictionaries", "Prepares a GET response"],
  ["JSON to validated data", "Inbound", "Needs `.is_valid()`", "Handles a POST body"]);
pair(8, "Field-level", "Object-level",
  ["`validate_price(self, value)`", "Price must be above zero", "Receives one value"],
  ["`validate(self, data)`", "End date must be after start date", "Compares several fields"]);
pair(8, "Session auth", "Token auth",
  ["Uses the browser cookie", "Needs a CSRF token", "Stateful", "Best for same-origin web"],
  ["`Authorization` header", "Immune to CSRF", "Best for mobile apps", "`obtain_auth_token`"]);
pair(8, "`Serializer`", "`ModelSerializer`",
  ["Declare every field yourself", "Write `create()` by hand"],
  ["Reads fields from the model", "Has `Meta.model`", "`create()` comes for free", "Infers `max_length`"]);
pair(8, "`@api_view`", "`ModelViewSet`",
  ["Maximum flexibility", "Good for a webhook", "`if request.method == 'GET'`", "Low abstraction"],
  ["Minimum boilerplate", "Highest abstraction", "Six CRUD actions for free", "Pairs with a router"]);
pair(8, "Search", "Filter",
  ["`?search=laptop`", "Keyword over several fields", "`search_fields`"],
  ["`?category=2`", "Set condition on a field", "`filterset_fields`", "`DjangoFilterBackend`"]);
pair(8, "Limit and offset", "Cursor",
  ["`?limit=10&offset=20`", "Skip 20, take 10"],
  ["Endless feed with new posts", "Opaque token", "No duplicates when data changes"]);
pair(8, "400", "405",
  ["Validation failed", "Title is missing", "`raise_exception=True`"],
  ["Method is not allowed", "DELETE on a GET and POST view"]);
pair(8, "Level 2", "Level 3",
  ["HTTP verbs", "Status codes", "GET, POST, PUT, DELETE"],
  ["HATEOAS", "Links to the next actions", "Hypermedia"]);

pair(9, "`StatelessWidget`", "`StatefulWidget`",
  ["A label that never changes", "No `setState()`", "Rebuilt only when the parent says so"],
  ["A slider", "Has `createState()`", "Paired with a State object", "Reacts to user input"]);
pair(9, "`createState()`", "`setState()`",
  ["Returns the State object", "Flutter calls it once per widget"],
  ["Triggers a rebuild", "Call it when data changes"]);
pair(9, "Hot reload", "Hot restart",
  ["Keeps the state", "Best for UI tweaks", "Does not rerun `main()`"],
  ["Loses the state", "You changed `initState()`", "Works on Flutter web, per the slides"]);
pair(9, "MVC", "MVVM",
  ["Controller handles user input", "Controller updates model or view"],
  ["Data binding", "Fits Flutter's reactive UI", "View updates by itself"]);
pair(9, "`lib/`", "`pubspec.yaml`",
  ["Holds `main.dart`", "Your app code"],
  ["Dependencies", "Assets"]);
pair(9, "Static typing", "Dynamic typing",
  ["Type known at compile time", "Java", "C++"],
  ["Type known at runtime", "Python", "JavaScript"]);

pair(10, "Responsive", "Adaptive",
  ["2 columns on phone, 4 on tablet", "Fits the screen size", "`LayoutBuilder`"],
  ["Cupertino on iOS, Material on Android", "Feels native on each platform", "Changes fonts per platform"]);
pair(10, "`Row`", "`Column`",
  ["Left to right", "Main axis is horizontal"],
  ["Top to bottom", "Main axis is vertical"]);
pair(10, "`Column`", "`ListView`",
  ["Does not scroll", "More configurable"],
  ["Scrolls when content is too long", "Less configurable, easier to use"]);
pair(10, "`Stack`", "`Card`",
  ["Widgets overlap", "Text on top of an image", "First child is the base"],
  ["Rounded corners and shadow", "Takes a single child"]);
pair(10, "`GridView.count`", "`GridView.extent`",
  ["Set the number of columns", "Exactly 3 columns"],
  ["Set the maximum tile width", "Tiles of at most 150 pixels"]);
pair(10, "Margin", "Padding",
  ["Outside the border", "Outermost layer of a Container"],
  ["Inside the border", "Between border and content"]);
pair(10, "`validate()`", "`save()`",
  ["Returns true or false", "Runs each `validator`"],
  ["Calls `onSaved`", "Comes after the check succeeds"]);
pair(10, "Tween", "Physics-based",
  ["Start and end are defined"],
  ["Looks like real-world motion", "A ball that bounces"]);
pair(10, "Material", "Cupertino",
  ["`Scaffold`", "Google's design language", "`FloatingActionButton`"],
  ["Apple's style", "iOS look and feel", "`CupertinoButton`"]);

pair(11, "Lateral", "Forward",
  ["Switching tabs", "Same level of hierarchy", "Navigation drawer"],
  ["Opening a post", "Parent to child screen", "Steps of a checkout"]);
pair(11, "Drawer", "Bottom bar",
  ["Six top-level destinations", "Five or more destinations"],
  ["Four top-level destinations", "Easy to reach with a thumb"]);
pair(11, "`push()`", "`pushReplacement()`",
  ["The old screen stays below", "Adds a route on top"],
  ["The old route is disposed", "Swaps the top route"]);
pair(11, "`push()`", "`pop()`",
  ["Go to a new screen", "Takes a Route"],
  ["Go back", "Removes the top route"]);
pair(11, "Anonymous route", "Named route",
  ["Defined inline", "`MaterialPageRoute` inside `push()`"],
  ["Defined in `MaterialApp`", "`pushNamed()`", "Passes data with `arguments`"]);
pair(11, "`TabBar`", "`TabBarView`",
  ["The row of tabs", "Sits in the `AppBar` in the example"],
  ["The content of each tab", "Children must match the tab order"]);
pair(11, "`async`", "`await`",
  ["Goes before the function body", "Marks a function"],
  ["Waits for a future", "Only works inside the other one"]);
pair(11, "`fromJson`", "`toJson`",
  ["Map to object", "Used on a response"],
  ["Object to map", "Used before sending"]);
pair(11, "Manual JSON", "Code generation",
  ["Small project", "`dart:convert`"],
  ["Medium to large project", "`json_serializable`", "External library writes the boilerplate"]);
pair(11, "Up", "Back",
  ["Follows the app's hierarchy", "Stays within one app"],
  ["Follows recent history", "Reverse chronological"]);
