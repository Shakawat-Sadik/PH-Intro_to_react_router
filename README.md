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
