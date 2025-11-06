import type { Task } from '../types/task'

interface TaskItemProps {
  task: Task
  onToggleStatus: (id: string) => void
  onRemove: (id: string) => void
}

export function TaskItem({ task, onToggleStatus, onRemove }: TaskItemProps) {
  const isCompleted = task.status === 'concluída'

  return (
    <div
      className={`bg-white rounded-lg shadow-md p-4 mb-4 transition-all duration-200 ${
        isCompleted ? 'opacity-75' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggleStatus(task.id)}
          className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
        />
        <div className="flex-1">
          <h3
            className={`text-lg font-semibold mb-2 ${
              isCompleted
                ? 'line-through text-gray-500'
                : 'text-gray-800'
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p
              className={`text-sm mb-3 ${
                isCompleted ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              {task.description}
            </p>
          )}
          <div className="flex items-center justify-between">
            <span
              className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                isCompleted
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {task.status}
            </span>
            <button
              onClick={() => onRemove(task.id)}
              className="text-red-600 hover:text-red-800 font-medium text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded px-2 py-1"
            >
              Remover
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

