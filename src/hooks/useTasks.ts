import { useState, useCallback } from 'react'
import type { Task } from '../types/task'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])

  const addTask = useCallback((title: string, description: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      status: 'pendente',
    }
    setTasks((prev) => [...prev, newTask])
  }, [])

  const toggleTaskStatus = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === 'pendente' ? 'concluída' : 'pendente',
            }
          : task
      )
    )
  }, [])

  const removeTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }, [])

  return {
    tasks,
    addTask,
    toggleTaskStatus,
    removeTask,
  }
}

