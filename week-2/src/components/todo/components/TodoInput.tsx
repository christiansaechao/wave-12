import { useState } from "react";
import type { TaskType } from "../TodoTypes";

type TodoInputProps = {
  addToList: (tasks: TaskType[]) => void;
  tasks: TaskType[];
};

export default function TodoInput({ addToList, tasks }: TodoInputProps) {
  const [input, setInput] = useState("");

  function addNewTask() {
    let new_task: TaskType = {
      id: Date.now(),
      title: input, // input
      description: "",
      isCompleted: false,
      createdAt: Date.now(),
      completedAt: null
    }

    addToList([...tasks, new_task]);
  }

  return (
    <div>
      <input
        style={{ backgroundColor: "white", color: "black" }}
        type="text"
        value={input}
        onChange={(event) => setInput(event.target.value)}
      />

      <button onClick={() => {
        if (input.trim() !== "") {
          addNewTask();
          setInput("");
        }
      }}>
        Add
      </button>
    </div>
  );
};