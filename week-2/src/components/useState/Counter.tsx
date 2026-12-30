import { useState } from "react";

/*
Requirements:
- Display a count starting at 0
- Add buttons for:
  - Increment (+1)
  - Decrement (-1)
  - Reset to 0
- Prevent count from going below 0
- Show a message when count is 0 (e.g., "You reached the limit")
*/

/*
  what are we keeping track of in the counter?
  data type: number
  functions/functionality:
    - a way to increment your counter
    - decrement your counter
    - reset the counter

  ui (html)
    increment: button
    decrement: button
    reset: button
*/

// syntax const [variable_name, setter_function] = useState(default_value);

// onClick, onSubmit, onChange

// Error: Infinite rerenders
// what can cause a rerender? when state updates, rerender triggers

// === strict comparison | check the datatypes, == loose comparison 

export function Counter() {
  const [count, setCount] = useState(0) // update state => cause a rerender 0 => 1

  function CheckDec() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  return (
    <div>
      <span>Count: {count}</span>
      <div>
        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={CheckDec}>Decrease</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
      {count === 0 && <p>You reached the limit</p>}
    </div>
  )
}