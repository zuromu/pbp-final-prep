topic(8);

// REST basics
q("s5", "JavaScript can already fetch JSON from a plain Django view. Why do the slides still recommend Django REST Framework?",
  ["It gives standard tools for serialization, validation, auth and permissions", "It makes every API secure by default, so permissions can be left out", "It replaces Django models and the ORM with a faster data layer", "It renders the JSON on the client, so the server does less work"],
  ["Right. You can build APIs in plain Django, but DRF cuts the repetitive code.", "You still have to choose the permissions yourself.", "DRF is built on top of Django and reuses its models and ORM.", "DRF runs on the server and returns the data from there."]);
q("s8", "An online shop already runs on Django. The client now wants a mobile app too. What is the best approach?",
  ["Reuse the backend and expose its features through APIs", "Build a second backend that only serves the mobile app", "Let the mobile app read the HTML pages and extract the data", "Connect the mobile app straight to the Django database"],
  ["Right. The same backend can serve both clients through an API.", "This duplicates the business logic for no reason.", "HTML is made for display. Apps need structured data.", "This skips validation, auth and permissions."]);
q("s9", "Which statement best describes an API?",
  ["An interface that lets two or more programs communicate", "A web server that stores data for mobile applications", "A JSON file that describes the structure of a database", "A protocol that only works between browser and server"],
  ["Right. It is a very general term: libraries, operating systems and web services all have APIs.", "A server can offer an API, but the API is the interface, not the server.", "JSON is a data format that an API may use.", "DirectX and Python's `random` are APIs too, with no browser involved."]);
q("s9", "According to the slides, which of these is an example of an operating system API?",
  ["DirectX", "jQuery", "Google Maps API", "HTMX"],
  ["Right. The slides list DirectX, WDDM and WPF under OS.", "jQuery is listed under library and framework.", "Google Maps is listed under web service.", "HTMX is listed under library and framework."]);
q("s11", "An app has a web frontend, an Android client and an iOS client. What is the main benefit of one shared REST API?",
  ["All clients reuse the same business logic and data", "All clients are forced to show an identical layout", "Each client can keep its own copy of the database", "The clients no longer need an internet connection"],
  ["Right. You do not rewrite the business logic per client.", "Each client still decides how to display the data.", "The point is sharing one source of data, not copying it.", "A REST API is reached over the network."]);
q("s12", "What does REST stand for?",
  ["Representational State Transfer", "Remote Execution Service Technology", "Resource Endpoint Standard Template", "Request State Transmission"],
  ["Right. It comes from Roy Fielding's dissertation in 2000.", "Made-up name. REST is not about remote execution.", "Made-up name, even though REST does use resources.", "Close in sound only. The R is for Representational."]);
q("s12", "Who first presented REST, and where?",
  ["Roy Fielding, in his 2000 dissertation", "Leonard Richardson, in his maturity model", "Tim Berners-Lee, in the first HTTP standard", "The Django team, in the DRF documentation"],
  ["Right. The dissertation was about architectural styles for network-based software.", "Richardson's model grades how RESTful an API is. It came later.", "He invented the Web, but REST is credited to Fielding.", "DRF is a tool for building REST APIs, not the origin of REST."]);
q("s12", "REST is best described as which of these?",
  ["A software architectural style", "A Python library for web APIs", "A data format similar to JSON", "A network protocol like HTTP"],
  ["Right. It describes a uniform interface between separate components, often in client and server setups.", "That describes DRF, not REST.", "REST APIs often use JSON, but REST is not a format.", "REST is usually used over HTTP, but it is not a protocol."]);
q("s15", "An API has one endpoint. Every operation is a POST to that same URI. Which Richardson Maturity level is it?",
  ["Level 0", "Level 1", "Level 2", "Level 3"],
  ["Right. This is the Swamp of POX: one URI, POST used as remote procedure call.", "Level 1 needs separate URIs for separate resources.", "Level 2 also needs proper HTTP verbs and status codes.", "Level 3 also needs hypermedia links."]);
q("s15", "What does an API need to reach Level 1 of the Richardson Maturity Model?",
  ["Distinct URIs for individual resources", "Correct use of GET, POST, PUT and DELETE", "Links to the next valid actions", "Token authentication on every endpoint"],
  ["Right. Level 1 has resources, but still a single HTTP verb.", "That is what Level 2 adds.", "That is Level 3, HATEOAS.", "Authentication is not part of the model."]);
q("s15", "The slides say this module applies DRF to reach which Richardson Maturity level?",
  ["Level 2, HTTP verbs and status codes", "Level 1, separate resource URIs", "Level 3, hypermedia controls", "Level 0, a single POST endpoint"],
  ["Right. Level 1 was already reached in Tutorial Module 04.", "That was already reached in Tutorial Module 04.", "Hypermedia is shown later as an advanced topic.", "That is the lowest level, the Swamp of POX."]);
q("s15", "An API response includes links that tell the client which valid actions come next. What is this called?",
  ["HATEOAS", "CSRF", "Content negotiation", "Deserialization"],
  ["Right. Hypermedia As The Engine Of Application State, Level 3.", "CSRF is an attack on cookie-based sessions.", "That is choosing the response format from the client's headers.", "That is turning incoming JSON into validated Python data."]);
q("s18", "A second API request only works because the server remembers something from the first request. Which REST constraint is challenged?",
  ["Stateless", "Cacheable", "Uniform interface", "Layered system"],
  ["Right. The request depends on state kept on the server.", "Cacheable is about saying whether a response can be stored.", "Uniform interface is about resources, representations and messages.", "Layered system is about proxies and CDNs staying invisible."]);
q("s16", "Which REST constraint separates user interface concerns from data storage concerns?",
  ["Client-server separation", "Uniform resource interface", "Stateless", "Cacheable"],
  ["Right. This lets each side evolve on its own.", "That is about how resources are identified and changed.", "That is about each request carrying its own context.", "That is about avoiding unnecessary round trips."]);
q("s16", "Proxies and CDNs sit between client and server without the client noticing. Which constraint allows this?",
  ["Layered system", "Uniform interface", "Client-server separation", "Stateless"],
  ["Right. Intermediaries stay invisible to the client.", "That is about how resources are identified and handled.", "That splits UI from storage. It says nothing about middle layers.", "That is about not keeping client state on the server."]);
q("s16", "Which REST constraint is described as optional in the slides?",
  ["Code on demand", "Stateless", "Client-server separation", "Uniform interface"],
  ["Right. Sending client scripts to execute is optional.", "Stateless is a core constraint.", "This is a core constraint.", "This is a core constraint."]);
q("s16", "Responses state clearly whether they may be stored and reused. What does this save?",
  ["Unnecessary round trips to the server", "The need to authenticate the same user twice", "Writing serializers for each model", "Having to use different HTTP verbs"],
  ["Right. That is the point of the Cacheable constraint.", "Caching does not replace authentication.", "Serializers are still needed.", "Verbs belong to the uniform interface."]);

// DRF setup
q("s22", "A mobile app and a web app both request product data. What should the backend return?",
  ["Structured data, and each client decides how to show it", "Finished HTML cards, so that both clients look exactly the same", "HTML for the web app and nothing for the mobile app", "CSS rules together with the product information"],
  ["Right. Display is the client's job.", "The slides say the backend does not need to decide how a card looks.", "Both clients need the data.", "Styling belongs to the client."]);
q("s20", "How does Django REST Framework relate to Django?",
  ["It is built on top of Django and reuses its models and ORM", "It is a replacement for Django that needs its own separate repository", "It is a JavaScript frontend that talks to Django", "It is a database engine made for Django projects"],
  ["Right. DRF views and serializers live next to normal Django views and templates.", "It lives inside the same repository.", "DRF runs on the server in Python.", "Django's database connections are reused as they are."]);
q("s23", "After `pip install djangorestframework`, what do you add to `INSTALLED_APPS`?",
  ["`'rest_framework'`", "`'djangorestframework'`", "`'django_rest'`", "`'drf'`"],
  ["Right. The package name and the app name are different.", "That is the pip package name, not the app name.", "No such app.", "No such app."]);
q("s25", "The permission class is `IsAuthenticatedOrReadOnly`. What happens to an anonymous visitor?",
  ["GET is allowed and POST is denied", "GET is denied and POST is allowed", "Both GET and POST are allowed", "Both GET and POST are denied"],
  ["Right. Reading is open, writing needs a login.", "This is the wrong way round.", "That would be `AllowAny`.", "That would be `IsAuthenticated`."]);
q("s26", "In a DRF app, which file usually holds the classes that convert Python objects to JSON and back?",
  ["`serializers.py`", "`permissions.py`", "`models.py`", "`admin.py`"],
  ["Right. A serializer handles both directions.", "That file holds custom permission classes.", "That file defines database tables.", "That file registers models in the admin site."]);
q("s26", "In a DRF function view, what do you return instead of calling `render()`?",
  ["A `Response` object", "A `Serializer` object", "A template name", "A raw JSON string"],
  ["Right. `Response` takes Python data and DRF renders it.", "You return its data, `Response(serializer.data)`, not the serializer.", "Templates belong to Django MTV.", "DRF does the conversion to JSON for you."]);

// Serializers
q("s27", "What does serialization do in DRF?",
  ["Turns model instances and QuerySets into simple Python data that can become JSON", "Parses incoming JSON, checks it, and saves it as a new row in the database", "Encrypts the response body before it is sent to the client", "Maps each URL pattern to the view that should handle it"],
  ["Right. It is the outbound direction.", "That is deserialization, the inbound direction.", "Serialization is not encryption.", "That is routing."]);
q("s27", "Incoming JSON is parsed, checked against rules and turned into Python data or model instances. What is this?",
  ["Deserialization", "Serialization", "Pagination", "Rendering"],
  ["Right. It is the inbound direction.", "That goes the other way, from Python to JSON.", "That splits big results into pages.", "That turns Python data into the final response body."]);
q("s27", "When does `.validated_data` become available on a serializer?",
  ["After `.is_valid()` succeeds", "As soon as the serializer is created", "After the response has been sent", "Only after calling `.errors`"],
  ["Right. If validation fails you read `.errors` instead.", "Nothing has been checked at that point.", "It is used before that, to save the object.", "`.errors` is for the failing case."]);
q("s28", "What is an advantage of `ModelSerializer` over the base `Serializer`?",
  ["It creates the fields from the model automatically", "It can be used without pointing to any model", "It makes every field read-only by default", "It removes the need to call `.is_valid()` before saving"],
  ["Right. It also gives you default `create()` and `update()`.", "It needs `Meta.model`.", "Only fields you mark, such as those in `read_only_fields`, are read-only.", "Input must still be validated."]);
q("s28", "You use the base `serializers.Serializer`. What do you have to write yourself?",
  ["Every field, plus `create()` and `update()`", "Only the `Meta` class with the field list", "Only the JSON renderer for the response", "Only the database migration for each field"],
  ["Right. The base class infers nothing.", "`Meta` with a field list is the `ModelSerializer` way.", "Renderers come with DRF.", "Serializers do not create tables."]);
q("s30", "Why should a product's ID normally be read-only in the serializer?",
  ["The database or app should control resource identity", "IDs are secret and must never be shown to any of the clients", "JSON has no way to represent a numeric ID", "Reading an ID from the request makes the API slow"],
  ["Right. Letting clients set IDs can cause conflicts or unwanted changes.", "Read-only fields are still shown in the output.", "JSON supports numbers and strings.", "The reason is safety, not speed."]);
q("s31", "Which method name makes DRF run a check on only the `price` field?",
  ["`validate_price(self, value)`", "`validate(self, data)`", "`clean_price(self)`", "`check_price(self, value)`"],
  ["Right. The pattern is `validate_<field_name>`.", "That is object-level validation over several fields.", "That is the pattern for Django forms.", "DRF does not look for this name."]);
q("s31", "The rule is: `end_date` must be after `start_date`. Where does this check belong in a serializer?",
  ["`validate(self, data)`", "`validate_end_date(self, value)`", "`read_only_fields`", "`Meta.fields`"],
  ["Right. Rules that compare several fields are object-level validation.", "A field-level method only receives that one value.", "That blocks input. It does not check it.", "That only lists which fields are exposed."]);
q("s31", "Validation fails and the view called `.is_valid(raise_exception=True)`. What does the client get?",
  ["400 Bad Request", "403 Forbidden", "405 Method Not Allowed", "201 Created"],
  ["Right. DRF returns it automatically with the field errors.", "403 is about permissions.", "405 is about the HTTP method.", "201 means a resource was created."]);

// Request and Response
q("s34", "A JavaScript client sends JSON to a Django endpoint. Why is `request.data` handier than `request.POST`?",
  ["DRF parses the JSON body for you", "It can only be read by logged-in users", "It skips validation, so it is quicker", "It already contains model instances"],
  ["Right. `request.POST` does not parse JSON bodies.", "It has nothing to do with login.", "Data still has to go through a serializer.", "It is raw parsed input, not checked and not a model."]);
q("s32", "Which content types can DRF's `request.data` handle with the parsers shown in the slides?",
  ["JSON, form data and multipart", "JSON and HTML, but no files", "Form data only, as in Django", "JSON only"],
  ["Right. That is the advantage over Django's `request.POST`.", "HTML is not an input format here, and multipart handles files.", "That describes the traditional `request.POST`.", "Form and multipart parsers are configured too."]);
q("s32", "DRF returns JSON to a script but an HTML page to a browser, from the same view. What makes this work?",
  ["Content negotiation", "CSRF protection", "Object-level validation", "Cursor pagination"],
  ["Right. DRF picks the format from the client's headers.", "That protects unsafe requests.", "That checks input across fields.", "That controls how results are split."]);
q("s37", "This view receives a DELETE request. What does DRF return?",
  ["405 Method Not Allowed", "404 Not Found", "400 Bad Request", "204 No Content"],
  ["Right. DELETE is not in the decorator's list.", "The URL exists, only the method is wrong.", "The input is not the problem here.", "That would mean a successful delete."],
  "@api_view(['GET', 'POST'])\ndef product_list(request):\n    ...");
q("s35", "Why is `many=True` needed here?",
  ["`products` is a collection, not one object", "The view supports many HTTP methods", "The model has many fields that must be converted", "Many users may call it at one time"],
  ["Right. Without it the serializer expects a single instance.", "Methods are listed in `@api_view`.", "The number of fields does not matter.", "It has nothing to do with traffic."],
  "products = Product.objects.all()\nserializer = ProductSerializer(products, many=True)\nreturn Response(serializer.data)");
q("s35", "A POST to the product list works and a new product is saved. Which status code does the slide code return?",
  ["201 Created", "200 OK", "204 No Content", "302 Found"],
  ["Right. `status=status.HTTP_201_CREATED`.", "200 is a general success, used for GET.", "204 has no body. It fits a successful DELETE.", "302 is a redirect."]);

// Auth
q("s38", "What is the difference between authentication and permission?",
  ["Authentication is who you are, permission is what you may do", "Authentication is what you may do, permission is who you are", "Authentication is for web clients, permission is for mobile clients", "They are two names for the same check in DRF"],
  ["Right. Identity first, then access rights.", "This is swapped.", "Both apply to every kind of client.", "DRF runs them as two separate steps."]);
q("s38", "In what order does DRF process a request?",
  ["Authentication, permission checks, view handler", "Permission checks, authentication, view handler", "View handler, authentication, permission checks", "Authentication, view handler, permission checks"],
  ["Right. Identity first, then access, then your code.", "Permissions need `request.user`, so authentication comes first.", "The view only runs after both checks.", "Permissions are checked before the view runs."]);
q("s38", "No credentials are sent with a request. What does DRF put in `request.user`?",
  ["`AnonymousUser`", "`None`", "The superuser", "An empty string"],
  ["Right. The permission class then decides if that is enough.", "DRF uses a special user object, not `None`.", "That would be a serious security hole.", "It is always a user object."]);
q("s40", "Alice logs in and tries to delete a product owned by Bob. Only owners may delete. What happens?",
  ["Authentication succeeds, authorization rejects it", "Authentication fails, so the request is rejected", "Both succeed, because Alice is logged in", "Both fail, because the product is not hers"],
  ["Right. We know who she is, but she is not allowed to do this.", "Her identity is known, so authentication worked.", "Being logged in is not the same as being allowed.", "Only the authorization part fails."]);
q("s38", "Which of these is NOT listed in the slides as a built-in DRF authentication scheme?",
  ["`IsAuthenticated`", "`SessionAuthentication`", "`TokenAuthentication`", "`BasicAuthentication`"],
  ["Right. This one is a permission class.", "Built-in scheme based on Django sessions.", "Built-in scheme based on a token header.", "Built-in scheme based on username and password."]);
q("s43", "The browser already sends the session cookie by itself. Why is a CSRF token still needed?",
  ["The cookie does not prove the request was meant by the real app", "The cookie is deleted from the browser each time that a page loads", "The CSRF token replaces the user's password", "The cookie only works for GET requests"],
  ["Right. The token is an extra check that the request came from the legitimate app.", "The session cookie stays until it expires or you log out.", "It is not a login credential.", "Cookies go along with POST too, which is the whole problem."]);
q("s41", "With `SessionAuthentication`, which request needs a valid CSRF token?",
  ["PATCH", "GET", "HEAD", "OPTIONS"],
  ["Right. Unsafe methods need it: POST, PUT, PATCH and DELETE.", "GET is a safe method.", "HEAD is a safe method.", "OPTIONS is a safe method."]);
q("s41", "In which header does an AJAX client send the CSRF token?",
  ["`X-CSRFToken`", "`Authorization`", "`Content-Type`", "`Accept`"],
  ["Right. The value comes from the `csrftoken` cookie.", "That header carries auth tokens.", "That states the format of the body.", "That states the format you want back."]);
q("s44", "Which view lets a client trade a username and password for a token?",
  ["`obtain_auth_token`", "`SpectacularAPIView`", "`DefaultRouter`", "`getCookie`"],
  ["Right. The client sends a POST with the credentials.", "That one serves the OpenAPI schema.", "That one generates URL patterns.", "That is a JavaScript helper for reading cookies."]);
q("s44", "You added `rest_framework.authtoken` to `INSTALLED_APPS`. What must you do next?",
  ["Run migrations to create the token table", "Create a `tokens.json` file by hand", "Remove the session middleware from settings", "Add a token field to each of your models"],
  ["Right. Tokens are stored in the database.", "No file is needed.", "Both can be used in one project.", "The app brings its own table."]);
q("s44", "What does a correct DRF token header look like?",
  ["`Authorization: Token 9944b09199c62bcf`", "`X-CSRFToken: Token 9944b09199c62bcf`", "`Cookie: Authorization=9944b09199c62bcf`", "`Token: Authorization 9944b09199c62bcf`"],
  ["Right. The word `Token`, a space, then the key.", "That header is for CSRF tokens.", "The token goes in a header, not in a cookie.", "The header name and the prefix are swapped."]);
q("s46", "Someone steals a valid auth token. What can they do?",
  ["Use the API with that user's privileges", "Nothing, because a password is also needed", "Read the database password of the server", "Only send GET requests to the API"],
  ["Right. Whoever holds the token is treated as that user.", "The token alone is the credential.", "A token gives API access, not server secrets.", "It works for everything the user may do."]);
q("s47", "Why is token authentication immune to CSRF, according to the slides?",
  ["Browsers do not attach custom headers to cross-origin requests", "Tokens are encrypted again on every request that is sent", "Tokens are stored in the browser's cookie jar", "The server compares the user's IP address on each of the requests"],
  ["Right. CSRF works because cookies are sent automatically. Custom headers are not.", "The same key is sent each time.", "Then they would have the same weakness as session cookies.", "This is not part of DRF token auth."]);
q("s47", "You are building an API for a mobile app and third-party clients. Which authentication fits best?",
  ["Token authentication", "Session authentication", "No authentication", "CSRF authentication"],
  ["Right. The comparison table lists mobile and third-party APIs here.", "That suits same-origin web apps.", "Then anyone could change data.", "CSRF is an attack, not a way to log in."]);
q("s47", "Which statement about cookie and session authentication is correct?",
  ["It is stateful, since session data is kept on the server", "It is stateless, since nothing is stored on the server", "It is safe from CSRF, so no extra token is needed", "It works best for third-party API consumers"],
  ["Right. The session lives in the database.", "That describes token auth in the table.", "It is vulnerable and needs a CSRF token.", "It suits same-origin web frontends."]);
q("s48", "How do you set the permission for a function-based DRF view?",
  ["`@permission_classes([IsAuthenticated])`", "`permission_classes = [IsAuthenticated]` in the body", "`@login_required(IsAuthenticated)`", "`@api_view([IsAuthenticated])`"],
  ["Right. It is a decorator placed on the function.", "That attribute style is for class-based views.", "That is a plain Django decorator with a different use.", "`@api_view` takes HTTP methods."]);
q("s50", "Alice sends a create request with `owner: Bob` in the body. What should the backend do?",
  ["Ignore it and use the authenticated user as the owner", "Trust it, because Alice has already logged in with a password", "Create the product for both Alice and Bob", "Ask the client to send the owner a second time"],
  ["Right. Use `serializer.save(owner=request.user)`.", "Clients can send anything. Never trust identity from the body.", "Ownership comes from who is logged in.", "Repeating it does not make it trustworthy."]);

// Views
q("s51", "What is a disadvantage of function-based DRF views?",
  ["Repeated boilerplate for CRUD across many resources", "They do not support the POST method", "They are hard to debug because of deep class hierarchies", "They cannot hold custom logic"],
  ["Right. This is why class-based views exist.", "They support any method you list.", "The slides say they are intuitive and easy to debug.", "They give the most flexibility."]);
q("s54", "How does `APIView` handle different HTTP methods?",
  ["With class methods such as `get()` and `post()`", "With `if request.method == ...` in one function", "With actions such as `list` and `create`", "With one URL pattern for each method"],
  ["Right. This removes the conditional branching.", "That is the function-based style.", "That is the ViewSet style.", "One URL can serve all methods."]);
q("s54", "What is the minimum you declare on `generics.ListCreateAPIView` to get working list and create endpoints?",
  ["`queryset` and `serializer_class`", "`get()` and `post()` methods", "`urlpatterns` and a router `basename`", "`model` and `template_name`"],
  ["Right. The mixins do the rest.", "The generic view already has them.", "Those belong to routing.", "That is the style of Django's HTML views."]);
q("s55", "Which list shows ViewSet actions rather than HTTP handlers?",
  ["list, create, retrieve, update, destroy", "get, post, put, patch, delete, head, options", "select, insert, update, drop", "push, pop, replace, remove"],
  ["Right. A ViewSet models the resource with semantic actions.", "These are HTTP method handlers, as in `APIView`.", "These are SQL words.", "These look like Flutter's Navigator."]);
q("s55", "What does `detail=True` mean here?",
  ["The action works on one specific product", "The response contains extra debug details", "The action is listed in the Swagger page", "The action needs a logged-in user"],
  ["Right. That is why the method receives `pk`.", "It does not change the response content.", "It is not a documentation setting.", "Login is controlled by permissions."],
  "@action(detail=True, methods=['post'])\ndef restock(self, request, pk=None):\n    product = get_object_or_404(Product, pk=pk)");
q("s57", "Why is restocking written as a custom action and not as `create`?",
  ["It changes the state of an existing product", "It has to delete the old product before adding it", "The `create` action can only accept GET", "A router cannot handle the create action"],
  ["Right. It is a domain-specific operation, not a new resource.", "The product stays, only its stock changes.", "`create` is for POST.", "Routers handle create by default."]);
q("s58", "Which DRF class has the highest abstraction level and gives you full CRUD automatically?",
  ["`ModelViewSet`", "`ViewSet`", "`APIView`", "`@api_view`"],
  ["Right. It implements all six standard actions.", "High abstraction, but you write the actions yourself.", "Medium abstraction.", "The lowest abstraction in the table."]);
q("s60", "`ModelViewSet` generates CRUD for you. Is the API now secure?",
  ["No, you still set up auth, permissions and validation", "Yes, it blocks every anonymous request by default", "Yes, as long as you register it with a router", "No, because `ModelViewSet` has no permission support"],
  ["Right. Generated does not mean protected.", "Access depends on your permission settings.", "Routers only create URLs.", "It supports `permission_classes`."]);
q("s61", "Based on the comparison table, which approach has the most flexibility for custom logic?",
  ["`@api_view` function views", "`APIView` and generics", "`viewsets.ViewSet`", "`viewsets.ModelViewSet`"],
  ["Right. The table says Maximum flexibility, with high boilerplate.", "High, but not the maximum.", "High, but not the maximum.", "This one is aimed at standard CRUD."]);
q("s61", "You need a webhook endpoint that does not follow CRUD. Which approach does the table suggest?",
  ["`@api_view` function view", "`viewsets.ModelViewSet`", "`generics.ListCreateAPIView`", "`HyperlinkedModelSerializer`"],
  ["Right. Simple endpoints, webhooks and custom non-CRUD.", "Best for standard RESTful resources.", "Made for standard list and create.", "This is a serializer, not a view."]);
q("s62", "What does `DefaultRouter` do?",
  ["Generates the standard REST paths for a ViewSet", "Sends each user to the correct HTML template", "Runs the database migrations for every app at once", "Turns JSON from the client into Python data"],
  ["Right. You only `register()` the ViewSet.", "Templates are not involved.", "That is `manage.py migrate`.", "That is the job of parsers."]);

// Advanced
q("s66", "What does `HyperlinkedModelSerializer` output instead of only a raw ID?",
  ["A URL that points to the resource", "A button that opens the resource", "A token that unlocks the resource", "A hash that hides the resource"],
  ["Right. The client does not have to build the path itself.", "APIs return data, not UI.", "Tokens come from authentication.", "Nothing is hidden."]);
q("s66", "Why do you pass `context={'request': request}` to a hyperlinked serializer?",
  ["It is needed to build full URLs", "It is needed to check the password", "It makes the JSON output smaller", "It turns off CSRF protection"],
  ["Right. The host comes from the request.", "Authentication has already happened.", "Size is not affected.", "It has no effect on CSRF."]);
q("s71", "A social feed scrolls forever and new posts keep arriving. Which pagination is the best fit?",
  ["`CursorPagination`", "`PageNumberPagination`", "`LimitOffsetPagination`", "No pagination"],
  ["Right. It prevents duplicated or skipped items when data changes.", "New posts push items onto other pages.", "Offsets shift when new posts arrive.", "Loading everything wastes memory and bandwidth."]);
q("s69", "Which query string belongs to `LimitOffsetPagination`?",
  ["`?limit=10&offset=20`", "`?page=2&page_size=10`", "`?search=keyboard`", "`?ordering=-price`"],
  ["Right. Take 10 records, starting after the first 20.", "That is `PageNumberPagination`.", "That is `SearchFilter`.", "That is `OrderingFilter`."]);
q("s69", "With `?limit=10&offset=20`, which records do you get?",
  ["Records 21 to 30", "Records 10 to 20", "Records 20 to 200", "Records 1 to 10"],
  ["Right. Skip 20, then take 10.", "The offset says how many to skip, not where to stop.", "The limit is 10, so only 10 come back.", "That would be offset 0."]);
q("s74", "A customer searches for 'keyboard' and wants the most expensive first. Which request is right?",
  ["`?search=keyboard&ordering=-price`", "`?search=keyboard&ordering=price`", "`?category=keyboard&search=-price`", "`?ordering=keyboard&search=price`"],
  ["Right. The minus sign means descending.", "Without the minus, the cheapest come first.", "A price order is not a search term.", "The two values are swapped."]);
q("s72", "In `search_fields`, what does the prefix `^` mean?",
  ["Starts with", "Exact match", "Full-text search", "Ends with"],
  ["Right. `'^name'` matches names that begin with the term.", "Exact match uses `=`.", "Full-text search uses `@`.", "The slides list no such prefix."]);
q("s77", "What is the difference between searching for 'laptop' and filtering by category 2?",
  ["Search matches a keyword over fields, filter applies a set condition", "Search applies a set condition to one field, filter matches a keyword over all", "Search runs in the browser, filter runs on the server", "Search is for admins, filter is for normal users"],
  ["Right. Filtering picks rows where a field meets a condition.", "This is swapped.", "Both run on the server.", "Neither depends on the role."]);
q("s75", "Which setting lets clients call `/products/?category=2` with django-filter?",
  ["`filterset_fields = ['category']`", "`search_fields = ['category']`", "`ordering_fields = ['category']`", "`read_only_fields = ['category']`"],
  ["Right, together with `DjangoFilterBackend` in `filter_backends`.", "That powers `?search=`.", "That powers `?ordering=`.", "That is a serializer setting."]);
q("s78", "What does `drf-spectacular` generate?",
  ["An OpenAPI 3.0 schema of your API", "A mobile client for your API", "Test data for your database", "Serializers for your models"],
  ["Right. Swagger UI then shows it as interactive docs.", "It documents the API. It does not build clients here.", "No. It only describes the API.", "It reads serializers, it does not write them."]);
q("s80", "The endpoints already work. Why still write API documentation?",
  ["It makes the API easier to understand, test and maintain", "DRF refuses to run without a schema", "It makes each API response smaller and faster to load", "It replaces the need for permissions"],
  ["Right. It also prevents misunderstandings between backend and frontend.", "Documentation is optional.", "Docs do not affect speed.", "Docs protect nothing."]);
q("s82", "In the hybrid hands-on app, what does the normal Django MTV view do?",
  ["Serves the first HTML page with CSS and JavaScript", "Serves the JSON for each create and update call", "Stores the auth token for the browser and mobile client", "Generates the Swagger page for the API"],
  ["Right. After that, JavaScript talks to the DRF endpoints.", "That is the DRF ViewSet.", "There is no mobile client in this hands-on.", "That is drf-spectacular."]);

// Tutorial 07
q("t3", "In Tutorial 07, at which stage does a request with a wrong URL fail, and how?",
  ["URL routing, 404 as an HTML page", "Permission, 403 as JSON", "Method check, 405 as JSON", "Serializer, 400 with field errors"],
  ["Right. It never reaches the API view, so Django answers with HTML.", "Permissions only run after a URL matched.", "The method is checked after the URL matched.", "Serializers run last."]);
q("t4", "A regular user tries to update a project that does not exist. The tutorial says they get 403, not 404. Why?",
  ["Permissions are checked before the object is looked up", "DRF turns every 404 into a 403 for safety", "The URL pattern does not match, so the request is denied", "The serializer rejects the update data first"],
  ["Right. The order of the stages explains the status code.", "DRF does return 404 to users who pass the permission check.", "Then it would be a 404 page.", "The serializer runs much later."]);
q("t16", "In Tutorial 07, what does `partial=True` do for a PATCH request?",
  ["Keeps the fields that were not sent as they are", "Saves only half of the records in the database", "Clears all fields that were not sent", "Skips validation for the fields that were sent"],
  ["Right. PATCH only changes what you send.", "It works on fields, not on records.", "Left-out fields keep their values.", "Sent fields are still validated."]);
q("t16", "Why should you not call `.json()` on the response of a successful DELETE in Tutorial 07?",
  ["The response is 204 and has no body", "The response is an HTML page, not JSON", "The response is encrypted", "The response is still loading"],
  ["Right. 204 No Content means exactly that.", "It is an API response with an empty body.", "No encryption is involved.", "It is complete, just empty."]);
q("t11", "What is the difference between `request.data` and `.validated_data`?",
  ["The first is unchecked input, the second passed validation", "The first is for reading with GET, the second for writing with POST", "The first is JSON text, the second is HTML", "The first is the output, the second is the input"],
  ["Right. Save from validated data only.", "Both are about input.", "Both are Python data.", "The output is `.data`."]);
q("t12", "Which methods are in DRF's `SAFE_METHODS`?",
  ["GET, HEAD and OPTIONS", "GET, HEAD and DELETE", "GET, POST and PUT", "POST and PATCH"],
  ["Right. These must not change data.", "DELETE removes data, so it is not safe.", "POST and PUT change data.", "Both change data."]);
q("t15", "A search on the project list finds nothing. What should the API return?",
  ["200 with an empty list", "404 with an error text", "204 No Content", "400 Bad Request"],
  ["Right. An empty list is a valid search result.", "404 is for one object that does not exist.", "The response does have a body: `[]`.", "The request itself was fine."]);

// Q&A slides that were still missing
q("s53", "Function-based views are easy to understand. Why not use them for everything?",
  ["Standard CRUD on many resources leads to duplicated code", "They cannot return the `Response` class that DRF provides", "They only accept requests from users who are logged in", "They have to be registered with a `DefaultRouter`"],
  ["Right. Class-based views and ViewSets remove that repetition.", "They return `Response` like any DRF view.", "Access depends on the permission classes.", "They use a normal `path()`. Routers are for ViewSets."]);
q("s65", "An API has one million products. Why is returning all of them in one response a bad design?",
  ["It wastes server resources, bandwidth and client time", "JSON arrays cannot hold more than ten thousand items", "DRF answers with 405 when a response is too large", "The serializer can only convert one object per request"],
  ["Right. Pagination splits the result into smaller parts.", "JSON has no such limit.", "405 is about the HTTP method.", "With `many=True` it converts a whole collection."]);
q("s68", "Why can a resource URL in the response be more useful than only its numeric ID?",
  ["The client gets a direct reference and builds no paths itself", "The URL hides the resource from users who are not logged in", "A URL takes up less space in the JSON than a number does", "The server no longer has to check any permissions"],
  ["Right. This is the idea behind hyperlinked APIs.", "A URL does not protect anything.", "A URL is longer than a number.", "Permissions are still checked on each request."]);

// Second look at slides with several facts
q("s23", "In the slide settings, `PAGE_SIZE` is 10 with `PageNumberPagination`. What does `GET /products/?page=3` return?",
  ["Products 21 to 30", "Products 3 to 13", "Products 31 to 40", "The first 3 products"],
  ["Right. Pages 1 and 2 hold the first 20.", "The page number is not a starting position.", "That would be page 4.", "The number picks a page, not an amount."]);
q("s23", "Which setting in `REST_FRAMEWORK` decides which input formats, such as JSON or form data, the API can read?",
  ["`DEFAULT_PARSER_CLASSES`", "`DEFAULT_RENDERER_CLASSES`", "`DEFAULT_PERMISSION_CLASSES`", "`DEFAULT_PAGINATION_CLASS`"],
  ["Right. Parsers read input, renderers write output.", "Renderers decide the output format.", "That decides who may do what.", "That decides how results are split."]);
q("s26", "A custom rule such as `IsOwnerOrReadOnly` usually goes in which file of a DRF app?",
  ["`permissions.py`", "`serializers.py`", "`admin.py`", "`apps.py`"],
  ["Right. Custom permission classes live there.", "That is for converting and validating data.", "That sets up the admin site.", "That holds the app's configuration."]);
q("s27", "`.is_valid()` returns `False`. Where do you find what went wrong with each field?",
  ["`serializer.errors`", "`serializer.validated_data`", "`request.data`", "`request.auth`"],
  ["Right. It holds detailed errors for each field.", "That is only for data that passed.", "That is the raw input.", "That holds the token or other credentials."]);
q("s31", "What does this validator do with a price of 0?",
  ["Rejects it with an error message", "Accepts it, because 0 is a number", "Changes it to 1 and saves it", "Skips it and checks the next field"],
  ["Right. The condition is `value <= 0`, so 0 is included.", "The check is about the size, not the type.", "It never changes the value.", "A raised error marks this field as invalid."],
  "def validate_price(self, value):\n    if value <= 0:\n        raise serializers.ValidationError(\n            \"Price must be greater than zero.\"\n        )\n    return value");
q("s48", "What is the effect of `owner=request.user` here?",
  ["The logged-in user is stored as the owner", "The client must send an owner in the JSON", "Only the owner may call this endpoint", "The owner is returned and not stored"],
  ["Right. The value comes from the server, not from the client.", "The client does not have to send it.", "Access is decided by the permission classes.", "`save()` writes it to the database."],
  "if serializer.is_valid():\n    serializer.save(owner=request.user)");
q("s54", "In a generic class-based view, where do you set the owner when an object is created?",
  ["`perform_create(self, serializer)`", "`get_queryset(self)`", "`validate_owner(self, value)`", "`render(self, request)`"],
  ["Right. It calls `serializer.save(owner=self.request.user)`.", "That chooses which objects the view works with.", "The owner should not come from client input.", "That belongs to HTML views."]);
q("s55", "Which ViewSet action handles `GET /products/5/`?",
  ["`retrieve`", "`list`", "`update`", "`create`"],
  ["Right. It returns one object.", "That handles `GET /products/`.", "That handles PUT on one object.", "That handles `POST /products/`."]);
q("s72", "In `search_fields`, which prefix asks for an exact match?",
  ["`=`", "`^`", "`@`", "`-`"],
  ["Right. For example `'=sku'`.", "That means starts with.", "That means full-text search.", "The minus is used in `ordering` for descending."]);
q("s84", "The hands-on page sends a POST with `fetch`. Why is `JSON.stringify(data)` used for the body?",
  ["It turns the JavaScript object into JSON text", "It encrypts the data before it leaves the page", "It checks the data against the serializer rules", "It adds the CSRF token to the request body"],
  ["Right. The `Content-Type: application/json` header tells DRF how to read it.", "It is plain text.", "Validation happens on the server.", "The token goes in the `X-CSRFToken` header."]);
q("s84", "A product is created with `fetch` and the list updates without a page reload. What makes this possible?",
  ["JavaScript calls `loadProducts()` after the response is OK", "Django renders the HTML template again on each POST", "The browser refreshes the page without showing it", "The serializer sends the new HTML to the browser"],
  ["Right. It fetches the JSON again and redraws the cards.", "The MTV view only serves the first page load.", "There is no reload at all.", "Serializers return data, not HTML."]);
q("s87", "Which statement sums up the job of ViewSets and routers together?",
  ["They cut boilerplate by generating standard REST routes", "They separate who you are from what you may do", "They convert Python objects to JSON and back", "They choose the response format for each client"],
  ["Right. That is one of the four closing points.", "That is authentication and permissions.", "That is serialization.", "That is `Response` with content negotiation."]);
