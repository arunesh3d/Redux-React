## Redux In React.js

Redux is a state management library that helps manage application state in a predictable way.
It is often used with React to store and manage data that needs to be accessed by multiple components without prop drilling.

### Core Concepts
- Store – Holds the entire application state in one place.
- Actions – Plain JavaScript objects that describe what happened.
- Reducers – Functions that take the current state and an action, and return a new state.
- Dispatch – Sends actions to the store.
- Selectors – Functions to read specific parts of the state.

### Used Library 

React Router for routing
```bash
npm i react-router-dom
```

Redux, React-Redux, and Redux Thunk for store implementations
```bash
npm i redux react-redux redux-thunk
```