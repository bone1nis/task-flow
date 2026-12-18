import { computed } from 'vue'

export function useTaskStats(tasks) {
  const total = computed(() => tasks.value.length)
  const done = computed(() => tasks.value.filter(task => task.status === 'done').length)
  const active = computed(() => total.value - done.value)

  return { total, active, done }
}
