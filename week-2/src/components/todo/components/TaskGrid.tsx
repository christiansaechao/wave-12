import { TaskCard } from "./TaskCard.tsx";
import type { TaskType } from "../TodoTypes"

export const TaskGrid = ({ tasks, deleteTask, completeTask }: { tasks: TaskType[], deleteTask: (id: number)=> void; completeTask: (id: number)=> void;}) => {
    
    return (
        <div>
            {tasks.map((task) => (
                <TaskCard
                    key={task.id}
                    {...task}
                    deleteTask={deleteTask}
                    completeTask={completeTask}
                />
            ))}
        </div>
    );
};