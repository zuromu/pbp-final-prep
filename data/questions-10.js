topic(10);

// Layout basics
q("s5", "Everything in Flutter is a widget. What advantage does this give when building interfaces?",
  ["One consistent model for structure and behavior", "Every widget gets the same size and position on screen", "Layouts do not need any nesting at all", "Widgets can be placed at fixed pixels only"],
  ["Right. It makes customization and reuse easier.", "Sizes depend on constraints.", "Nesting is how layouts are built.", "Flutter layouts are flexible."]);
q("s10", "Why should a Flutter developer understand the widget tree?",
  ["It shows how constraints and properties pass to widgets", "It shows how many users have the app installed", "It is needed to write the `pubspec.yaml` file of the project", "It decides which language the app is written in"],
  ["Right. That affects both appearance and performance.", "That is analytics.", "That file has nothing to do with the tree.", "Flutter always uses Dart."]);
q("s11", "What is Flutter's layout rule?",
  ["Constraints go down, sizes go up, parent sets position", "Sizes go down, constraints go up, child sets position", "Constraints go up, sizes go up, parent sets position", "Constraints go down, sizes go down, child sets position"],
  ["Right. Know this one by heart.", "All three parts are wrong.", "Constraints come from the parent, so they go down.", "Sizes are reported up, and the parent sets the position."]);
q("s11", "What is a constraint in Flutter's layout system?",
  ["A minimum and maximum width and height", "The exact x and y position of a widget", "The color and border of a container", "The maximum number of child widgets"],
  ["Right. It is a set of 4 doubles.", "Position is set by the parent later.", "That is styling.", "There is no such rule."]);
q("s11", "Who decides the position of a widget on the screen?",
  ["Its parent", "The widget itself", "Its first child", "The user's settings"],
  ["Right. A widget does not know its own position.", "The slides list this as a limitation.", "Children only report their size.", "Not part of the layout rule."]);
q("s13", "Why does Flutter use the rule 'constraints go down, sizes go up'?",
  ["To keep layouts predictable and flexible", "To make each widget in a row the same size", "To let children control the parent", "To avoid using a widget tree"],
  ["Right. Parents control space and alignment.", "Children may still choose different sizes.", "It is the other way round.", "The rule works on the tree."]);
q("s44", "A child wants to be wider than its parent's constraints allow. What happens?",
  ["It can only choose a size within the constraints", "It always gets the size that it asks for and overflows", "The parent is removed from the widget tree", "The app switches to a horizontal layout"],
  ["Right. A widget usually cannot have any size it wants.", "The parent's constraints come first.", "The tree does not change.", "Nothing like this happens by itself."]);
q("s44", "Why is it impossible to know a widget's exact size and position by looking only at that widget?",
  ["It depends on the parents above it, up the whole tree", "Flutter picks the size at random when it builds", "The size is only known to the operating system at runtime", "The size is stored on the Django backend"],
  ["Right. You have to look at the tree as a whole.", "Layout follows clear rules.", "Flutter does its own layout.", "The backend knows nothing about layout."]);
q("s15", "Which group of widgets takes a single `child`?",
  ["`Center`, `Container`, `Padding`", "`Row`, `Column`, `Stack`", "`ListView`, `Row`, `Center`", "`Stack`, `Padding`, `Column`"],
  ["Right. To show several widgets inside one of these, give it a `Row` or `Column`.", "These take a `children` list.", "`ListView` and `Row` take `children`.", "`Stack` and `Column` take `children`."]);
q("s15", "Which property does `Column` use for the widgets inside it?",
  ["`children`", "`child`", "`items`", "`body`"],
  ["Right. It takes a list of widgets.", "That is for single-child widgets.", "`Column` has no such property.", "That belongs to `Scaffold`."]);
q("s16", "What does this do?",
  ["Centers the text horizontally and vertically", "Centers the text only horizontally", "Makes the text bold and larger", "Centers the text vertically but not across"],
  ["Right. `Center` works in both directions.", "It also centers vertically.", "`Center` does not change the text style.", "It centers in both directions."],
  "Center(\n  child: Text('Hello World'),\n)");
q("s18", "What makes a widget appear on the screen?",
  ["Returning it from the app's `build()` method", "Adding its name to `pubspec.yaml`", "Calling `print()` with the widget", "Saving the file inside the `test/` folder"],
  ["Right. A Flutter app is itself a widget.", "That file is for packages and assets.", "That only writes to the console.", "That folder holds tests."]);

// Container, row, column
q("s20", "Which list shows `Container` properties named in the slides?",
  ["padding, margin, borders, color", "children, flex, spacing, wrap", "onPressed, style, icon, label", "key, validator, onSaved, reset"],
  ["Right. Together they style and space one child.", "`Container` takes one `child`.", "These fit buttons.", "These fit forms."]);
q("s20", "In the Container box diagram, what is the order from outside to inside?",
  ["Margin, border, padding, content", "Padding, border, margin, content", "Border, margin, padding, content", "Margin, padding, border, content"],
  ["Right. Same idea as the CSS box model.", "Padding is inside the border.", "Margin is outside the border.", "The border sits between margin and padding."]);
q("s22", "What can inconsistent padding between elements cause?",
  ["An uneven look and confusion about what belongs together", "A compile error in the layout widgets of the app", "A slower network connection between the app and the backend", "A loss of the data entered in the form"],
  ["Right. Spacing tells users how elements relate.", "It is a design problem, not a code error.", "Padding does not touch the network.", "Data is not affected."]);
q("s27", "You want three icons next to each other from left to right. Which widget?",
  ["`Row`", "`Column`", "`Stack`", "`Center`"],
  ["Right. `Row` arranges widgets horizontally.", "`Column` is vertical.", "`Stack` overlaps widgets.", "`Center` takes one child."]);
q("s8", "The slide shows three icons, each with a label under it, side by side. Which structure fits?",
  ["A `Row` with three `Column` widgets", "A `Column` with three `Row` widgets", "A `Stack` with three `Center` widgets", "A `Center` with three `Text` widgets"],
  ["Right. The row goes across, each column holds an icon and a label.", "That would put the icons under each other.", "That would overlap them.", "`Center` only takes one child."]);
q("s33", "A yellow and black striped pattern appears at the edge of your app. What does it mean?",
  ["The layout is too large for the space it has", "The app has lost its network connection", "A form field did not pass its validation", "Hot reload failed because of a syntax error"],
  ["Right. This is the overflow warning.", "Network problems do not draw stripes.", "Validation shows an error text.", "A syntax error shows up in the console."]);
q("s34", "Three images, each 150 pixels wide, sit in a `Row` on a 400 pixel wide screen. What is the fix in the slides?",
  ["Wrap each image in an `Expanded` widget", "Wrap each image in its own `Center` widget", "Put the whole row into a `Container`", "Replace the `Row` with an `AppBar`"],
  ["Right. The images then share the available width.", "`Center` does not shrink them to fit.", "The row would still be too wide.", "That is not a fix for overflow."]);
q("s35", "How deeply can you nest rows and columns?",
  ["As deeply as you need", "Only one level deep", "At most three levels", "Nesting is not allowed"],
  ["Right, according to the slides.", "The rating example already goes deeper.", "There is no such limit.", "Nesting is the normal way to build layouts."]);

// Lists, grid, stack, card
q("s38", "What does `ListView` offer that `Column` does not?",
  ["Automatic scrolling when the content is too long", "The option to hold more than one child widget", "A drop shadow and rounded corners around it", "Overlapping of the widgets in its list"],
  ["Right. It is like a column that scrolls.", "`Column` also takes several children.", "That is `Card`.", "That is `Stack`."]);
q("s39", "Which statement about `ListView` is correct?",
  ["It can be laid out horizontally or vertically", "It can only be laid out vertically, like `Column`", "It is more configurable than `Column`", "It shows its items in a grid"],
  ["Right. It is vertical unless you change the scroll direction.", "Horizontal is possible too.", "It is less configurable, but easier to use.", "That is `GridView`."]);
q("s40", "You want a grid with exactly 3 columns. Which constructor?",
  ["`GridView.count`", "`GridView.extent`", "`ListView.builder`", "`Stack.count`"],
  ["Right. You set the number of columns.", "That sets the maximum width of a tile.", "That makes a list.", "This does not exist."]);
q("s40", "What do you specify with `GridView.extent`?",
  ["The maximum pixel width of a tile", "The exact number of columns in a row", "The total number of tiles", "The height of the app bar"],
  ["Right. Flutter then works out how many columns fit.", "That is `GridView.count`.", "That comes from the children.", "Not related to a grid."]);
q("s41", "You want to put text on top of an image. Which widget?",
  ["`Stack`", "`Row`", "`ListTile`", "`GridView`"],
  ["Right. `Stack` lets widgets overlap.", "`Row` puts them side by side.", "That is a row with text and icons.", "That lays items out in a grid."]);
q("s41", "In a `Stack`, which child is at the bottom?",
  ["The first one in the list", "The last one in the list", "The largest one in size", "The one that was tapped last"],
  ["Right. It is the base, and later children go on top of it.", "The last one is on top.", "Size does not decide the order.", "Taps do not change the order."]);
q("s41", "What is true about a `Stack`'s content?",
  ["It cannot scroll", "It is sorted by size", "It must be text only", "It is limited to two children"],
  ["Right. The same is true for a `Card`.", "The order comes from the list of children.", "Any widget can go in.", "It takes a list of any length."]);
q("s42", "Which widget has rounded corners, a drop shadow, and one child?",
  ["`Card`", "`Stack`", "`Expanded`", "`Column`"],
  ["Right. It comes from the Material library. The slide has the title GridView by mistake, but it describes Card.", "It takes several children and has no shadow.", "It only makes a child fill the space.", "It has no shadow and takes several children."]);
q("s42", "A `Card` accepts only one child. How do you show a title, text and a button in it?",
  ["Give it a `Column` as its child", "Use three `Card` widgets in one", "Pass a list to the `child` property", "Use a `TabController` as the child"],
  ["Right. The child can be a widget that holds several children.", "That makes three separate cards.", "`child` takes one widget, not a list.", "That is not a widget for layout."]);
q("s43", "What is a `ListTile`?",
  ["A row with up to 3 lines of text and optional icons", "A list that loads more items while you scroll", "A tile in a grid that has a fixed maximum pixel width", "A column that can hold only images"],
  ["Right. It is easier to use than `Row`, but less configurable.", "That describes a scrolling list.", "That belongs to `GridView`.", "It is a row with text."]);

// Material, adaptive, responsive
q("s47", "What makes an app a Material app?",
  ["It uses Material Design components such as `Scaffold` and `AppBar`", "It only uses widgets that start with the word Cupertino", "It adapts its look to the design guidelines of each platform it runs on", "It can only be installed on Android phones"],
  ["Right. Material is Google's design language.", "Those follow Apple's style.", "That describes an adaptive app.", "Material apps run on iOS too."]);
q("s48", "Which widget belongs to a non-material app in Apple's style?",
  ["`CupertinoButton`", "`FloatingActionButton`", "`SnackBar`", "`Scaffold`"],
  ["Right. Cupertino widgets follow the iOS look and feel.", "This is a Material component.", "This is a Material component.", "This is a Material component."]);
q("s47", "What gives a Material app its shared colors, typography and shapes?",
  ["`ThemeData`", "`GlobalKey`", "`FutureBuilder`", "`RouteSettings`"],
  ["Right. You pass it to `MaterialApp` through the `theme` property.", "That identifies a form or widget.", "That builds UI from async data.", "That carries information about a route."]);
q("s51", "A grid shows 2 columns on a phone and 4 on a tablet, with the same design. What is this?",
  ["Responsive", "Adaptive", "Declarative", "Asynchronous"],
  ["Right. The layout changes with the available space.", "Adaptive also changes design and behavior per platform.", "That is about describing UI in code.", "That is about not waiting for slow work."]);
q("s55", "The app uses Material widgets on Android and Cupertino widgets on iOS. What is this?",
  ["Adaptive", "Responsive", "Stateless", "Hybrid"],
  ["Right. The goal is to feel native on every platform.", "Responsive is only about size, orientation and space.", "That is a kind of widget.", "Not the term used in the slides."]);
q("s55", "What is the goal of an adaptive app?",
  ["To feel native on each platform", "To look the same on each platform", "To use as few widgets as possible", "To work without any layout widgets"],
  ["Right. It follows the conventions of each platform.", "It changes its look on purpose.", "The number of widgets is not the goal.", "Layout is still needed."]);
q("s56", "Which two approaches to responsive design in Flutter do the slides name?",
  ["`LayoutBuilder` and `MediaQuery.of()`", "`Navigator` and `MaterialPageRoute`", "`Form` and `GlobalKey`", "`Future` and `FutureBuilder`"],
  ["Right. Both give you information about the available space.", "Those are for moving between screens.", "Those are for forms.", "Those are for async work."]);
q("s57", "Which are the three categories to consider for platform-adaptive apps?",
  ["Layout, input, idioms and norms", "Design, testing, deployment", "Model, view, controller", "Rows, columns, stacks"],
  ["Right. Idioms and norms are the habits users expect on each platform.", "These are development stages.", "That is an architecture pattern.", "These are layout widgets."]);
q("s53", "Why does input responsiveness matter for apps on several devices?",
  ["People use touch, keyboards and trackpads differently", "Each kind of device needs its own version of the backend", "Touch screens cannot show any forms", "It makes the app's download size smaller"],
  ["Right. The UI must handle each kind of input well.", "One backend can serve them all.", "They can.", "Input handling does not change the size."]);

// Animation
q("s59", "What is the main building block of Flutter's animation system?",
  ["The `Animation` class", "The `Form` class", "The `Navigator` class", "The `Overlay` class"],
  ["Right. It holds the value that changes while the animation runs.", "That groups input fields.", "That manages routes.", "That lets widgets float on top of others."]);
q("s59", "An animation has a defined beginning and end point. Which type is it?",
  ["Tween animation", "Physics-based animation", "Route animation", "Reverse animation"],
  ["Right. It moves between two known values.", "That one imitates real-world motion.", "Not one of the two types in the slides.", "Not one of the two types in the slides."]);
q("s59", "What describes a physics-based animation?",
  ["Its motion resembles real-world behavior", "It moves between two values that are set by you", "It only works on physical devices", "Its start and end points are defined"],
  ["Right. For example a bounce or a spring.", "Moving between set values is a tween.", "It also runs in emulators.", "That is a tween animation."]);
q("s61", "How can subtle animations improve an app?",
  ["They give feedback and visual continuity", "They replace the need for validation", "They make the loading of network data faster", "They reduce the number of widgets"],
  ["Right. The interface feels responsive and not static.", "Input must still be checked.", "They do not affect the network.", "They may even add widgets."]);

// Forms
q("s65", "Why wrap input fields in a `Form` widget?",
  ["It gives validation and state management in one place", "Text fields cannot be shown outside of a `Form`", "It sends the data to the server when the fields are valid", "It encrypts everything the user types"],
  ["Right. Handling each field alone is more work.", "A `TextField` works without a `Form`.", "You still write the request yourself.", "It does not encrypt anything."]);
q("s69", "What is the right order to read a text field's value?",
  ["Create a controller, give it to the field, read its text", "Read the text, create a controller, give it to the field", "Give the field a key, call `push()`, read the route", "Create a route, give it to the field, call `pop()`"],
  ["Right. These are the three steps in the slides.", "There is nothing to read before the controller is connected.", "`push()` is for navigation.", "Routes are for navigation."]);
q("s72", "`myController` is connected to a `TextField`. How do you get what the user typed?",
  ["`myController.text`", "`myController.value()`", "`myController.getInput()`", "`myController.validate()`"],
  ["Right. It returns a `String`.", "It is not read with this call.", "This method does not exist.", "`validate()` belongs to the form state."]);
q("s74", "Why does a form get a `GlobalKey<FormState>`?",
  ["To identify the form and validate it later", "To encrypt the data before it is sent", "To give each text field its own controller", "To load the form from the server"],
  ["Right. You reach the form with `_formKey.currentState`.", "A key is an identifier, not encryption.", "That is what a `TextEditingController` is for.", "The form is built on the device."]);
q("s74", "Why is the form with a `GlobalKey` built as a `StatefulWidget`?",
  ["The key is created once and not on every build", "A `StatelessWidget` cannot contain text fields", "A `StatelessWidget` cannot have a `build()` method", "The key only works after a hot restart"],
  ["Right. Making a new `GlobalKey` each build is expensive.", "It can contain them.", "It does have one.", "It works right away."]);
q("s76", "What should a `validator` return when the input is valid?",
  ["`null`", "`true`", "An empty string", "The input value"],
  ["Right. Null means there is no error message.", "A validator returns a `String` or null, not a bool.", "Any string, even an empty one, counts as an error.", "Returning a string would count as an error."]);
q("s76", "The user leaves this field empty and submits. What happens?",
  ["The text `Please enter some text` is shown", "The form is submitted with an empty string", "The app crashes with a null error", "The field is removed from the form"],
  ["Right. A returned string is the error message.", "Validation stops this.", "The code checks for null first.", "The field stays where it is."],
  "validator: (value) {\n  if (value == null || value.isEmpty) {\n    return 'Please enter some text';\n  }\n  return null;\n}");
q("s67", "What does `_formKey.currentState!.validate()` return?",
  ["`true` if all fields are valid, otherwise `false`", "A list with the error messages of all invalid fields", "The values of all fields as a map", "Nothing, it only clears the fields"],
  ["Right. It also runs each field's validator.", "Messages are shown under the fields.", "It does not return the values.", "Clearing is `reset()`."]);
q("s67", "Which form method calls `onSaved` on every field?",
  ["`save()`", "`validate()`", "`reset()`", "`createState()`"],
  ["Right. You normally call it after validation succeeds.", "That runs the validators.", "That puts the fields back to the start.", "That belongs to a stateful widget."]);
q("s67", "What does the form's `reset()` method do?",
  ["Returns the form to its initial state", "Validates the form a second time", "Sends the form to the backend", "Closes the screen with the form"],
  ["Right. It clears what the user entered.", "That is `validate()`.", "You need a network call for that.", "That is `Navigator.pop()`."]);
q("s66", "Which `Form` property decides when fields are validated automatically?",
  ["`autovalidateMode`", "`validateOnChange`", "`child`", "`key`"],
  ["Right. For example `AutovalidateMode.onUserInteraction`.", "`Form` has no property with this name.", "That holds the fields.", "That identifies the form."]);
q("s82", "The backend already validates the data. Why validate in the app as well?",
  ["Instant feedback and fewer needless requests", "The backend's checks are not reliable at all", "Then the backend checks can be removed", "Flutter forms do not work without it"],
  ["Right. But keep the backend checks too.", "They are still the important ones for safety.", "Never do this. A client can be bypassed.", "A form can work without validators."]);
q("s83", "Which property handles a tap on an `ElevatedButton`?",
  ["`onPressed`", "`validator`", "`controller`", "`children`"],
  ["Right. Events are handled through `onXxxx` properties.", "That belongs to a `TextFormField`.", "That belongs to text fields.", "A button takes one `child`."]);
q("s77", "What does the submit button in the slides do first?",
  ["Checks if the form is valid", "Shows a success message", "Clears the text field", "Goes to the next screen"],
  ["Right. Only then it shows the success `SnackBar`.", "That comes after the check.", "The slides do not do this.", "The slides do not do this."]);

// Tutorial 09
q("t5", "In a `Column`, which property positions the children horizontally?",
  ["`crossAxisAlignment`", "`mainAxisAlignment`", "`alignment`", "`textDirection`"],
  ["Right. A column's main axis is vertical, so the cross axis is horizontal.", "That positions them vertically in a column.", "That is used by `Stack` and `Container`.", "That is about reading direction."]);
q("t7", "A `Column` has too much content for the screen. How does Tutorial 09 make it scroll?",
  ["Wrap it in a `SingleChildScrollView`", "Wrap it in a `SizedBox` with a fixed height", "Set `scroll: true` on the column", "Wrap it in a `Stack`"],
  ["Right. `Column` and `Row` do not scroll by default.", "That sets a size or adds space.", "`Column` has no such property.", "`Stack` cannot scroll."]);
q("t7", "Two containers in a `Row` are both wrapped in `Expanded` with the default flex. How is the width split?",
  ["Equally", "The first one takes it all", "By the length of their text", "Two thirds and one third"],
  ["Right. The default flex is 1 for both.", "Both have the same flex.", "Flex decides it, not the text.", "That would need flex values 2 and 1."]);
q("t6", "What does `crossAxisCount: 2` do in `GridView.count`?",
  ["Shows the grid with two columns", "Shows only two items in total", "Adds two pixels between the items", "Repeats each of the items twice"],
  ["Right. The cross axis of a vertical grid is horizontal, so it counts columns.", "All children are shown.", "Spacing has its own properties.", "Items are not repeated."]);

// Second look at slides with several facts
q("s11", "Put Flutter's layout steps in the right order.",
  ["Get constraints, ask children for sizes, position them, report own size", "Report own size, position children, ask for their sizes, get constraints", "Position children, get constraints, report own size, ask for sizes", "Ask children for sizes, report own size, get constraints, position them"],
  ["Right. Constraints arrive first, and the widget's own size is told to the parent last.", "This is the reverse.", "Children cannot be placed before their size is known.", "Children need constraints before they can pick a size."]);
q("s14", "How do you change the position of a single visible widget such as `Text`?",
  ["Wrap it in a layout widget such as `Center`", "Set its `x` and `y` properties directly", "Move it to another folder of the project", "Give it a `GlobalKey` with a position"],
  ["Right. Layout widgets control position and alignment.", "A widget does not decide its own position.", "Folders have no effect on the layout.", "A key identifies a widget."]);
q("s24", "The slide layout has text on the left and an image on the right. The text side has several lines. Which structure fits?",
  ["A `Row` with a `Column` and an image", "A `Column` with a `Row` and an image", "A `Stack` with a `Row` and an image", "A `ListView` with three image widgets"],
  ["Right. The row splits left and right, the column stacks the text.", "That puts the image below the text.", "That puts them on top of each other.", "That makes a scrolling list."]);
q("s29", "You have an icon and want a text label directly under it. What do you do?",
  ["Put both in a `Column`", "Put both in a `Row`", "Put both in an `Expanded`", "Put both in a `Center`"],
  ["Right. The icon comes first in the list, then the text.", "That puts the label next to the icon.", "`Expanded` takes one child and fills space.", "`Center` takes only one child."]);
q("s36", "A rating line shows five stars and then the text '170 Reviews'. Which widget holds them together?",
  ["`Row`", "`Column`", "`Stack`", "`GridView`"],
  ["Right. They are next to each other.", "That would put the text below the stars.", "That would overlap them.", "That is for many items in rows and columns."]);
q("s54", "Which of these is part of making an app adaptive and not just responsive?",
  ["Using iOS route transitions on an iPhone", "Showing more columns on a wider screen", "Letting text wrap on a small screen", "Making images shrink to fit the width"],
  ["Right. Adaptive follows the habits of the platform.", "That is responsive layout.", "That is responsive layout.", "That is responsive layout."]);
q("s56", "Which call gives you the size of the screen inside a `build()` method?",
  ["`MediaQuery.of(context).size`", "`Navigator.of(context).size`", "`Theme.of(context).size`", "`Form.of(context).size`"],
  ["Right. You can then change the layout for small or large screens.", "That is for routes.", "That is for colors and text styles.", "That is for form state."]);
q("s71", "How do you connect `myController` to a `TextField`?",
  ["`TextField(controller: myController)`", "`TextField(child: myController)`", "`TextField(key: myController)`", "`myController.add(TextField())`"],
  ["Right. After that, `myController.text` holds the input.", "`TextField` has no `child`.", "A key identifies the widget.", "Controllers do not hold widgets."]);
q("s75", "Which type of key is used for the form in the slides?",
  ["`GlobalKey<FormState>`", "`GlobalKey<MyCustomForm>`", "`ValueKey<String>`", "`FormKey<TextField>`"],
  ["Right. The comment in the slide code stresses `FormState`.", "It refers to the state of the form, not to your own widget.", "That is another kind of key.", "This class does not exist."]);
q("s77", "The form is filled in correctly and the user taps Submit. What happens in this code?",
  ["A `SnackBar` with 'Processing Data' is shown", "An error text is shown under the text field", "The form is cleared and can be used again", "Nothing, since `validate()` returns `false`"],
  ["Right. `validate()` returns `true`, so the block runs.", "That happens when the input is not valid.", "That needs `reset()`.", "It returns `true` for valid input."],
  "onPressed: () {\n  if (_formKey.currentState!.validate()) {\n    ScaffoldMessenger.of(context).showSnackBar(\n      const SnackBar(content: Text('Processing Data')),\n    );\n  }\n}");
q("s79", "In the example form, which widget sits directly inside the `Form` and holds the fields and the button?",
  ["`Column`", "`Padding`", "`ElevatedButton`", "`TextFormField`"],
  ["Right. `Form` takes one child, so a `Column` holds the rest.", "That goes around the button.", "That is inside the `Padding`.", "That is one of the column's children."]);

// Same ideas as the December 2024 exam, with new examples
q("s40*", "This grid scrolls horizontally. Where does `C` appear?",
  ["To the right of `A`, at the start of a new column", "Below `A`, at the start of a new row", "To the right of `B`, in the same row", "Below `B`, as the third item of one column"],
  ["Right. With horizontal scrolling, `crossAxisCount` counts rows. `A` and `B` fill the first column, then `C` starts the next.", "This is the normal vertical grid, where `A` and `B` are next to each other.", "`B` is in the second row. `C` goes back to the first row.", "There are only 2 rows, so a third item cannot go below `B`."],
  "GridView.count(\n  scrollDirection: Axis.horizontal,\n  crossAxisCount: 2,\n  children: [Text('A'), Text('B'), Text('C')],\n)");
q("s40*", "This grid uses the default scroll direction. How are the four items placed?",
  ["`A B` on the first row, `C D` on the second", "`A C` on the first row, `B D` on the second", "`A B C D` next to each other on one row", "`A`, `B`, `C` and `D` below each other"],
  ["Right. By default a grid scrolls vertically and `crossAxisCount` counts columns.", "That is what you get with `scrollDirection: Axis.horizontal`.", "That needs `crossAxisCount: 4`.", "That needs `crossAxisCount: 1`."],
  "GridView.count(\n  crossAxisCount: 2,\n  children: [Text('A'), Text('B'), Text('C'), Text('D')],\n)");
q("s44*", "Which statements about layout in Flutter are true?\n1. A widget chooses its own position on the screen.\n2. A child gives constraints to its parent.\n3. A widget chooses its own size, within the constraints it got.",
  ["Only 3", "Only 1", "1 and 3", "2 and 3"],
  ["Right. The parent sets the position, and constraints go down from parent to child.", "The parent decides the position.", "Statement 1 is false. The parent sets the position.", "Statement 2 is the wrong way around. Constraints go down."]);
q("s11*", "A parent is 200 wide with padding 10 on all sides. Its first child is 180 wide and 40 high and sits at x: 10, y: 10. The second child is placed directly under it. What is the position of the second child?",
  ["x: 10, y: 50", "x: 10, y: 40", "x: 190, y: 10", "x: 0, y: 50"],
  ["Right. The first child starts at y 10 and is 40 high, so it ends at 50.", "This forgets the 10 pixels of padding at the top.", "This is the spot to the right of the first child, not under it.", "The padding on the left also counts, so x stays 10."]);
q("s11*", "A parent is 320 wide with padding 10. Two children of equal width sit side by side and fill the space. How wide is each child, and at which x does the second one start?",
  ["150 wide, starting at x: 160", "160 wide, starting at x: 160", "150 wide, starting at x: 150", "155 wide, starting at x: 165"],
  ["Right. 320 minus 20 leaves 300, so 150 each. The second starts at 10 + 150.", "This forgets the padding. Only 300 pixels are left for the children.", "The width is right, but the first child starts at 10 and not at 0.", "The padding is on both sides, so subtract 20 and not 10."]);
q("s20*", "Which statements about `Container` are true?\n1. It is a widget.\n2. You can give it padding and margin.\n3. It only works inside a `MaterialApp`.",
  ["1 and 2", "1 and 3", "2 and 3", "1, 2 and 3"],
  ["Right. `Container` is a basic widget that also works without Material.", "Statement 3 is false. It also works in a non-material app.", "Statement 3 is false, and `Container` is a widget.", "Statement 3 is false. It also works in a non-material app."]);
q("s48*", "You build an app without Material widgets. Which of these do you NOT get by default?\n1. An app bar\n2. A title\n3. A background color",
  ["1, 2 and 3", "Only 1", "1 and 2", "2 and 3"],
  ["Right. Without Material you have to build all three yourself.", "The title and the background color are missing too.", "The background color is missing too.", "The app bar is a Material widget, so it is missing too."]);
q("s53*", "Which statements fit an adaptive app better than a responsive one?\n1. It accepts mouse, keyboard and touch input.\n2. Elements move to fit different screen sizes.\n3. Features work well on every platform.",
  ["1 and 3", "1 and 2", "2 and 3", "Only 2"],
  ["Right. Input and platform behavior are about adapting. Statement 2 is responsive.", "Statement 2 is about screen size, so it is responsive.", "Statement 2 is about screen size, so it is responsive.", "Statement 2 is exactly what responsive means."]);
q("s59*", "What can you do with Flutter's `AnimationController`?\n1. Play an animation forward or in reverse\n2. Stop a running animation\n3. Set the animation to a specific value",
  ["1, 2 and 3", "Only 1", "1 and 2", "1 and 3"],
  ["Right. It has `forward()`, `reverse()`, `stop()` and a `value`. You can also set its lower and upper bound.", "It can also stop, and jump to a value.", "You can also set its `value` directly.", "It also has a `stop()` method."]);
q("s83*", "You want something to happen when the user taps an image twice quickly. Which widget has `onDoubleTap`?",
  ["`GestureDetector`", "`ElevatedButton`", "`Padding`", "`ListView`"],
  ["Right. Wrap the image in it. It also has `onTap` and `onLongPress`.", "This has `onPressed` and `onLongPress`, but no double tap.", "This only adds space around its child.", "This scrolls its children. It has no tap handlers."]);
q("s76*", "Which statements about this field are true?\n1. An empty field gives the message `Title is required`.\n2. A filled field gives `null`, so it is valid.\n3. `null` from the validator means there was an error.",
  ["1 and 2", "1 and 3", "2 and 3", "1, 2 and 3"],
  ["Right. A validator returns a text when something is wrong and `null` when all is fine.", "Statement 3 is false. `null` means the input is valid.", "Statement 3 is false, and statement 1 is true.", "Statement 3 is false. `null` means the input is valid."],
  "TextFormField(\n  validator: (value) {\n    if (value == null || value.isEmpty) {\n      return 'Title is required';\n    }\n    return null;\n  },\n)");
q("s74*", "What is `_formKey` good for?\n1. It identifies this form uniquely.\n2. It lets you validate the form from the submit button.\n3. It only lets users type numbers.",
  ["1 and 2", "1 and 3", "2 and 3", "1, 2 and 3"],
  ["Right. With the key you reach `_formKey.currentState!.validate()`.", "Statement 3 is false. A key does not change what users can type.", "Statement 3 is false. A key does not change what users can type.", "Statement 3 is false. A key does not change what users can type."],
  "final _formKey = GlobalKey<FormState>();");
