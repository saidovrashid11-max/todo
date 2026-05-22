import { Droppable } from "@hello-pangea/dnd"
import TaskCard from "./TaskCard"

export default function TaskColumn({ title, status, tasks, remove, user, claimTask, completeTask, isAdmin }: any) {
    return (
        <Droppable droppableId={status}>
            {(provided) => (
                <div className="column" ref={provided.innerRef} {...provided.droppableProps}>
                    <h2>{title}</h2>
                    {tasks
                        .filter((i: any) => i.status === status)
                        .map((i: any, index: number) => (
                            <TaskCard
                                key={i.id}
                                task={i}
                                index={index}
                                remove={remove}
                                user={user}
                                claimTask={claimTask}
                                completeTask={completeTask}
                                isAdmin={isAdmin}
                            />
                        ))}
                    {tasks.filter((i: any) => i.status === status).length === 0 && (
                        <div className="empty-column">No tasks yet. Drag a task here or create one from the admin panel.</div>
                    )}
                    {provided.placeholder}
                </div>
            )}
        </Droppable>
    )
}