# React Router Hooks Overview

## `useNavigation`

This hook provides information about the current navigation state, including form actions, data, and location. It is useful for tracking the progress of navigation events.

`console.log(useNavigation)`

```chromeDevTool
Object
    formAction: undefined
    formData: undefined
    formEncType: undefined
    formMethod: undefined
    json: undefined
    location: undefined
    state: "idle"
    text: undefined
    [[Prototype]]: Object
```

## `useNavigate``useNavigate`

This hook returns a function that allows you to programmatically navigate to different routes. It is commonly used for redirecting users after certain actions or events.

`console.log(useNavigate)`

```chromeDevTool
anonymous()
    length: 1
    name: ""
    arguments: (...)
    caller: (...)
    [[FunctionLocation]]: react-router.js?v=14827eed:4216
    [[Prototype]]: AsyncFunction
        constructor: ƒ AsyncFunction()
        Symbol(Symbol.toStringTag): "AsyncFunction"
        arguments: (...)caller: (...)
        [[Prototype]]: ƒ ()
    [[Scopes]]: Scopes[3]
        0: Closure (useNavigateStable) {router: {…}, id: '0-3', activeRef: {…}}
        1: Module {isRedirectStatusCode: ƒ, normalizeNavigateOptions: ƒ, isModifiedEvent: ƒ, encodeViaTurboStream: ƒ, decode: ƒ, …}
        2: Global {window: Window, self: Window, document: document, name: '', location: Location, …}
```

## React Router Concepts

### Hooks

Hooks are functions provided by React Router to interact with the routing system.

1. **`useLoaderData`**:  
   - A hook that retrieves the data returned by the `loader` function for the current route.  
   - Example: Fetching data for a route and accessing it in the component.

2. **`useNavigate`**:  
   - A hook that provides a function to programmatically navigate between routes.  
   - Example: Redirecting users after a form submission.

3. **`useNavigation`**:  
   - A hook that provides information about the current navigation state, such as whether a navigation is in progress.  
   - Example: Showing a loading spinner during navigation.

4. **`useParams`**:  
   - A hook that retrieves dynamic parameters from the URL.  
   - Example: Accessing `:id` in a route like `/users/:id`.

---

### Components

Components are React elements provided by React Router to define and manage routes.

1. **`createBrowserRouter`**:  
   - A function to create a router instance for web applications using the browser's history API.  
   - Example: Setting up routes for a React app.

2. **`RouterProvider`**:  
   - A component that provides the router context to the application.  
   - Example: Wrapping the app with `RouterProvider` to enable routing.

3. **`Outlet`**:  
   - A component that renders the child routes of the current route.  
   - Example: Used in layouts to display nested routes.

4. **`Navigate`**:  
   - A component that performs a programmatic navigation to another route.  
   - Example: Redirecting users to a login page if they are not authenticated.

5. **`NavLink`**:  
   - A component for navigation links that adds styling to indicate the active route.  
   - Example: Highlighting the current page in a navigation bar.

6. **`Link`**:  
   - A component for navigation links without the active styling provided by `NavLink`.  
   - Example: Simple navigation between pages.

---

### Route Configuration Properties

These are properties used in route definitions to configure the behavior of routes.

1. **`path`**:  
   - The URL path for the route.  
   - Example: `/home`, `/users/:id`.

2. **`Component`**:  
   - The React component to render for the route.  
   - Example: `<Home />`, `<UserDetails />`.

3. **`Loader`**:  
   - A function that fetches data for the route before rendering the component.  
   - Example: Fetching user data for a `/users/:id` route.

4. **`children`**:  
   - Nested routes under a parent route.  
   - Example: Defining sub-routes for `/dashboard`.

5. **`errorElement`**:  
   - A React component to render when an error occurs in the route.  
   - Example: Showing a custom error page.

6. **`HydrateFallback`**:  
   - A fallback component for server-side rendering (SSR) hydration.  
   - Example: Displaying a loading spinner while the app hydrates.
