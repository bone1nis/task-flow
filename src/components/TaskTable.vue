<script setup>
import { ref } from 'vue'
import TaskStatus from './TaskStatus.vue'
import TaskRename from './TaskRename.vue'
import { showTags } from '../sharedState'
import { priorityLabels, priorityColors } from '../data/taskOptions'

const props = defineProps({
  tasks: { type: Array, default: () => [] },
  members: { type: Array, default: () => [] },
  formatAssignee: { type: Function, required: true }
})

const emit = defineEmits(['rename', 'delete', 'change-status'])
const expandedId = ref(null)
const editingId = ref(null)

function getAssignee(id) {
  return props.members.find(member => member.id === id)
}

function rename(id, title) {
  emit('rename', id, title)
  editingId.value = null
}
</script>

<template>
  <div class="table-scroll">
    <table class="task-table" aria-label="Задачи команды">
      <thead>
        <tr>
          <th>Задача</th>
          <th>Статус</th>
          <th>Исполнитель</th>
          <th>Приоритет</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="task in tasks" :key="task.id" :class="task.status">
          <td>
            <TaskRename
              v-if="editingId === task.id"
              :title="task.title"
              @save="rename(task.id, $event)"
              @cancel="editingId = null"
            />
            <button
              v-else
              class="row-toggle"
              :aria-expanded="expandedId === task.id"
              @click="expandedId = expandedId === task.id ? null : task.id"
            >
              {{ expandedId === task.id ? '▾' : '▸' }}
              <span class="task-title">{{ task.title }}</span>
            </button>
            <p v-if="expandedId === task.id" class="task-description">{{ task.description || 'Без описания' }}</p>
            <div v-if="showTags && task.tags?.length" class="tag-row">
              <span v-for="tag in task.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </td>
          <td>
            <TaskStatus :title="task.title" :status="task.status"
              @change-status="emit('change-status', task.id, $event)" />
          </td>
          <td>{{ formatAssignee(getAssignee(task.assigneeId)) }}</td>
          <td>
            <span class="task-priority" :style="{ color: priorityColors[task.priority] }">
              {{ priorityLabels[task.priority] }}
            </span>
          </td>
          <td>
            <div class="controls">
              <BaseButton class="secondary" @click="editingId = task.id">Переименовать</BaseButton>
              <BaseButton class="danger" @click="emit('delete', task.id)">Удалить</BaseButton>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.table-scroll { overflow-x: auto }
table { width: 100%; border-collapse: collapse; text-align: left; font-size: 14px }
th, td { padding: 12px 8px; border-bottom: 1px solid #879bb540 }
td:first-child { min-width: 230px; overflow-wrap: anywhere }
.row-toggle { background: none; border: 0; color: inherit; padding: 0; text-align: left; font-weight: bold }
.done .task-title { text-decoration: line-through }
.tag-row { margin-top: 8px }
.btn, .input { padding: 9px }
td:last-child .controls { flex-wrap: nowrap }
</style>
