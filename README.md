
1. What is JSX, and why is it used?
  Answer:
    JSX (JavaScript XML) is a syntax extension in React that allows us to write HTML-like code inside JavaScript. It makes code more readable and helps describe the UI structure easily. Behind the scenes, JSX gets converted into React.createElement() calls.

2. What is the difference between State and Props?
  Answer: 
    State:
      I. Managed within the component (local).
      II. Can change over time (mutable).
      III. Used to handle dynamic data (e.g., form inputs, toggle buttons).

    Props:
      I. Passed from parent to child components.
      II. Read-only (immutable).
      III. Used to share data and functions between components.

3. What is the useState hook, and how does it work?
  Answer: 
    ** useState is a built-in React hook that allows functional components to manage state.
    ** It returns an array with two values: [stateValue, setStateFunction].
    ** stateValue stores the current data.
    ** setStateFunction updates the value and re-renders the component.

    Example:
      const [count, setCount] = useState(0);


4. How can you share state between components in React?
  Answer: 
  To share state:
    **Lift state up: Move the state to a common parent and pass it down to children via props.

    ** Context API: Share state globally without prop drilling.

    ** State management libraries: Use tools like Redux, Zustand, or Recoil for complex apps.

5. How is event handling done in React?

Answer: 
    Event handling in React is similar to HTML but uses camelCase and JavaScript functions.

  Example:
  <button onClick={handleClick}>Click Me</button>

  ** You pass a function reference, not a string.
  ** Events are synthetic (React’s wrapper around native events for cross-browser compatibility).