import { Draggable } from "@hello-pangea/dnd"

export default function TaskCard({ task, index, remove, user, claimTask, completeTask, isAdmin }: any) {
    const canClaim = task.status === "todo" && (!task.assignedTo || task.assignedTo === user.email)
    const canComplete = task.status === "progress" && (task.assignedTo === user.email || isAdmin)

    return (
        <Draggable draggableId={task.id} index={index}>
            {(provided) => (
                <div className="task" ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                    <div className="task-header">
                        <h3>{task.title}</h3>
                        <span className="badge">{task.status}</span>
                    </div>
                    <p>{task.desc}</p>
                    <div className="task-meta">
                        <div><strong>Created by:</strong> {task.createdBy || "Unknown"}</div>
                        <div><strong>Assigned:</strong> {task.assignedTo || "Unassigned"}</div>
                        {task.status === "done" && <div><strong>Completed by:</strong> {task.completedBy || task.assignedTo || "Unknown"}</div>}
                    </div>
                    {task.status === "todo" && task.assignedTo && task.assignedTo !== user.email && (
                        <div className="task-note">This task is assigned to {task.assignedTo}</div>
                    )}
                    <div className="task-actions">
                        {canClaim && <button className="task-action" onClick={() => claimTask(task.id)}>Take task</button>}
                        {canComplete && <button className="task-action" onClick={() => completeTask(task.id)}>Complete</button>}
                        {isAdmin && <button className="task-delete" onClick={() => remove(task.id)}>Delete</button>}
                    </div>
                </div>
            )}
        </Draggable>
    )
}
