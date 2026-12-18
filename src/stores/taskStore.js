import { ref } from 'vue'
import { defineStore } from 'pinia'
import { createSeedTasks } from '../data/seedTasks.js'
import { useTaskStats } from '../composables/useTaskStats.js'

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref(createSeedTasks())
  let nextId = Math.max(0, ...tasks.value.map(task => task.id)) + 1

  function addTask(draft) {
    const title = draft.title.trim()
    if (!title) return

    tasks.value.unshift({
      id: nextId++,
      title,
      description: draft.description.trim(),
      status: 'todo',
      priority: draft.priority,
      assigneeId: draft.assigneeId,
      tags: []
    })
  }

  function removeTask(id) {
    tasks.value = tasks.value.filter(task => task.id !== id)
  }

  function changeStatus(id, status) {
    const task = tasks.value.find(task => task.id === id)
    if (task && ['todo', 'progress', 'done'].includes(status)) task.status = status
  }

  function updateTask(id, title) {
    const task = tasks.value.find(task => task.id === id)
    if (task && title.trim()) task.title = title.trim()
  }

  return {
    tasks,
    ...useTaskStats(tasks),
    addTask,
    removeTask,
    changeStatus,
    updateTask
  }
})
