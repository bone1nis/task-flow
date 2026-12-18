<script setup>
import TaskCard from './TaskCard.vue'

const props = defineProps({
  tasks: { type: Array, default: () => [] },
  members: { type: Array, default: () => [] },
  formatAssignee: { type: Function, required: true },
  editingId: { type: Number, default: null }
})

const emit = defineEmits(['edit', 'rename', 'delete', 'change-status'])

function getAssignee(id) {
  return props.members.find(member => member.id === id)
}
</script>

<template>
  <div class="task-grid">
    <TaskCard
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      :tags="task.tags"
      :assignee="getAssignee(task.assigneeId)"
      :format-assignee="formatAssignee"
      :editing="editingId === task.id"
      @edit="emit('edit', $event)"
      @rename="(id, title) => emit('rename', id, title)"
      @delete="emit('delete', $event)"
      @change-status="(id, status) => emit('change-status', id, status)"
    />
  </div>
</template>
