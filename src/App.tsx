import { useTasks } from './hooks/useTasks'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'

function App() {
  const { tasks, addTask, toggleTaskStatus, removeTask } = useTasks()

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Gerenciador de Tarefas
          </h1>
          <p className="text-gray-600">Organize suas tarefas de forma simples</p>
        </header>

        <TaskForm onAddTask={addTask} />
        <TaskList
          tasks={tasks}
          onToggleStatus={toggleTaskStatus}
          onRemove={removeTask}
        />
      </div>
    </div>
  )
}

export default App

