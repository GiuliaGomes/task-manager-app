import type { Task } from '../types/task'
import { TaskItem } from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  onToggleStatus: (id: string) => void
  onRemove: (id: string) => void
}

export function TaskList({
  tasks,
  onToggleStatus,
  onRemove,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-gray-500 text-lg">
          Nenhuma tarefa cadastrada. Adicione uma nova tarefa acima!
        </p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Lista de Tarefas ({tasks.length})
      </h2>
      <div>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleStatus={onToggleStatus}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  )
}

