<script setup>
import { ref } from 'vue'
import TaskList from './TaskList.vue'

defineProps({
  tasks: { type: Array, default: () => [] },
  members: { type: Array, default: () => [] },
  formatAssignee: { type: Function, required: true }
})

const emit = defineEmits(['delete', 'change-status', 'rename'])
const editingId = ref(null)

function rename(id, title) {
  emit('rename', id, title)
  editingId.value = null
}
</script>

<template>
  <TaskList
    :tasks="tasks"
    :members="members"
    :format-assignee="formatAssignee"
    :editing-id="editingId"
    @edit="editingId = $event"
    @rename="rename"
    @delete="emit('delete', $event)"
    @change-status="(id, status) => emit('change-status', id, status)"
  />
</template>
