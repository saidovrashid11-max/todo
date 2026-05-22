import { useEffect, useState } from "react"
import { signOut, onAuthStateChanged } from "firebase/auth"
import { ref, push, onValue, remove as firebaseRemove, update } from "firebase/database"
import { DragDropContext } from "@hello-pangea/dnd"
import { auth, db } from "./firebase"
import Login from "./components/Login"
import Navbar from "./components/Navbar"
import TaskColumn from "./components/TaskColumn"
import "./App.css"

interface TaskData {
  id: string
  title: string
  desc: string
  status: string
  createdBy: string
  assignedTo?: string | null
  completedBy?: string | null
}

const ADMIN_EMAIL = "admin@gmail.com"

const USERS = [
  { label: "Admin", email: "admin@gmail.com" },
  { label: "User 1", email: "user1@gmail.com" },
  { label: "User 2", email: "user2@gmail.com" },
  { label: "User 3", email: "user3@gmail.com" },
  { label: "User 4", email: "user4@gmail.com" }
]

export default function App() {
  const [user, setUser] = useState<any>(null)
  const [tasks, setTasks] = useState<TaskData[]>([])
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [assignee, setAssignee] = useState("")

  const isAdmin = user?.email === ADMIN_EMAIL

  useEffect(() => {
    onAuthStateChanged(auth, (u) => {
      setUser(u)
    })

    const tasksRef = ref(db, "tasks")
    onValue(tasksRef, (snapshot) => {
      const data = snapshot.val()
      if (data) {
        const tasksArray = Object.entries(data).map(([id, task]: [string, any]) => ({
          id,
          ...task
        }))
        setTasks(tasksArray)
      } else {
        setTasks([])
      }
    })
  }, [])

  const logout = async () => {
    await signOut(auth)
    setUser(null)
  }

  const addTask = async () => {
    if (!title.trim() || !desc.trim()) {
      alert("Enter title and description")
      return
    }
    const newTask = {
      title: title.trim(),
      desc: desc.trim(),
      status: "todo",
      createdBy: user.email,
      assignedTo: assignee.trim() || null,
      completedBy: null
    }
    const tasksRef = ref(db, "tasks")
    await push(tasksRef, newTask)
    setTitle("")
    setDesc("")
    setAssignee("")
  }

  const deleteTask = async (id: string) => {
    const taskRef = ref(db, `tasks/${id}`)
    await firebaseRemove(taskRef)
  }

  const claimTask = async (id: string) => {
    const taskRef = ref(db, `tasks/${id}`)
    await update(taskRef, { status: "progress", assignedTo: user.email, completedBy: null })
  }

  const completeTask = async (id: string) => {
    const taskRef = ref(db, `tasks/${id}`)
    await update(taskRef, { status: "done", completedBy: user.email })
  }

  const onDragEnd = async (result: any) => {
    if (!result.destination) return
    if (result.destination.droppableId === result.source.droppableId) return
    const task = tasks.find((item) => item.id === result.draggableId)
    if (!task) return
    const destination = result.destination.droppableId
    if (destination === "progress") {
      if (task.status !== "todo") return
      if (task.assignedTo && task.assignedTo !== user.email && !isAdmin) {
        alert("This task is assigned to another user.")
        return
      }
    }
    if (destination === "done") {
      if (task.status !== "progress") return
      if (task.assignedTo && task.assignedTo !== user.email && !isAdmin) {
        alert("Only the assigned user can complete this task.")
        return
      }
    }
    if (destination === "todo" && !isAdmin) {
      alert("Only admin can return tasks to Todo.")
      return
    }
    const taskRef = ref(db, `tasks/${result.draggableId}`)
    await update(taskRef, {
      status: destination,
      completedBy: destination === "done" ? user.email : null,
      assignedTo: destination === "progress" && !task.assignedTo ? user.email : task.assignedTo
    })
  }

  if (!user) return <Login setUser={setUser} />

  return (
    <div className="app">
      <Navbar user={user} logout={logout} />

      {isAdmin && (
        <div className="add-box">
          <div className="add-group">
            <input
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              placeholder="Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
            <select
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
            >
              <option value="">Assign to user</option>
              {USERS.filter((item) => item.email !== ADMIN_EMAIL).map((item) => (
                <option key={item.email} value={item.email}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
          <button onClick={addTask}>Create task</button>
        </div>
      )}

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board">
          <TaskColumn
            title="Todo"
            status="todo"
            tasks={tasks}
            remove={deleteTask}
            user={user}
            claimTask={claimTask}
            completeTask={completeTask}
            isAdmin={isAdmin}
          />
          <TaskColumn
            title="Progress"
            status="progress"
            tasks={tasks}
            remove={deleteTask}
            user={user}
            claimTask={claimTask}
            completeTask={completeTask}
            isAdmin={isAdmin}
          />
          <TaskColumn
            title="Done"
            status="done"
            tasks={tasks}
            remove={deleteTask}
            user={user}
            claimTask={claimTask}
            completeTask={completeTask}
            isAdmin={isAdmin}
          />
        </div>
      </DragDropContext>
    </div>
  )
}
