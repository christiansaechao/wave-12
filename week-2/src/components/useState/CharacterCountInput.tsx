import { useState } from "react";

/*
Requirements:
- Create a textarea input
- Show character count
- Limit to 25 characters
- If limit exceeded:
  - Show warning or change style
  - Disable submit button
*/

export default function CharacterCounter() {
  const [text, setText] = useState("");
  const validText = text.length > 25;

  return (
    <div>
      This is my text: {text}
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)} />
      <p>Character Count: {text.length} / 25</p>

      {validText && (<p>You exceeded the limit</p>)}
      <button disabled={validText}>Submit</button>
    </div>
  );
};