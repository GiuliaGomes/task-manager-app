export type TaskStatus = 'pendente' | 'concluída'

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
}

