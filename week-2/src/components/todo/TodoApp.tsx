import { useState } from "react";
import { TaskGrid } from "./components/TaskGrid";
import TodoInput from "./components/TodoInput";
import type { TaskType } from "./TodoTypes";

/*
Requirements:
- Input field to add a task
- Button to add task to a list
- Display list of tasks
- Bonus:
  - Delete a task
  - Mark task as completed
*/

// TodoInput expects 1 function add task
// TaskGrid expects an array [] of type Task { id, title, description, isCompleted, completed_at, created_at }
// state is component memory

// count => count + 1 // entirely different value
// count = 2
// [], the spread operator
// [...tasks, task] new array

export default function TodoApp() {
  const [tasks, addToList] = useState<TaskType[]>([]);

  function completeTask(id: number) {

    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        task.isCompleted = true;
        task.completedAt = Date.now()
      }

      return task;
    })


    addToList(updatedTasks)
  }


  /**
   * 1. user clicks delete button
   * 2. deleteTask() runs
   * 3. create a new array with only the tasks we want to keep
   */

  function deleteTask(id: number) {
    const updatedTasks = tasks.filter((task) => task.id !== id);// ["wash the dog"]

    addToList(updatedTasks);
  }

  // const deleteTask = tasks.filter((task) => task.id != id)

  return (
    <div>
      <TodoInput addToList={addToList} tasks={tasks} />
      <TaskGrid tasks={tasks} deleteTask={deleteTask} completeTask={completeTask} />
    </div>
  )
};