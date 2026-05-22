export interface Task {
  id?: string
  title: string
  desc: string
  status: string
  createdBy: string
  assignedTo?: string | null
  completedBy?: string | null
}

export interface UserType {
  uid: string
  displayName: string
  photoURL: string
  role: string
}
