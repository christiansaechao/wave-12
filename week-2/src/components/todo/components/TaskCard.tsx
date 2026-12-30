import type { TaskType } from "../TodoTypes"

// title, description
// delete button
// button to mark complete

type TaskCardType = TaskType & {
    deleteTask: (id: number) => void;
    completeTask: (id: number) => void;
}

export const TaskCard = (props: TaskCardType) => {
    const { id, title, description, isCompleted, createdAt, completedAt, deleteTask, completeTask } = props;
    const date = new Date(createdAt);

    return (
        <div>
            <h2>{title}</h2>
            <p>{description}</p>
            <span>{date.toISOString()}</span>
            <div>
                <button onClick={() => deleteTask(id)}>Delete</button>
                <button onClick={() => completeTask(id)}>Done</button>
            </div>

        </div>
    )
}