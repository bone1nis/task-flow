<script setup>
import TaskStatus from './TaskStatus.vue'
import TaskRename from './TaskRename.vue'
import ThemeBadge from './ThemeBadge.vue'
import { showTags } from '../sharedState'
import { statusLabels, priorityLabels, priorityColors } from '../data/taskOptions'

defineProps({
  task: {
    type: Object,
    required: true,
    validator: task => task.id != null && typeof task.title === 'string' && !!task.title.trim()
  },
  tags: { type: Array, default: () => [] },
  assignee: { type: Object, default: null },
  formatAssignee: { type: Function, required: true },
  editing: Boolean
})

const emit = defineEmits(['edit', 'rename', 'delete', 'change-status'])
</script>

<template>
  <article class="task-card" :class="task.status">
    <div class="card-top">
      <span class="task-status">{{ statusLabels[task.status] }}</span>
      <span class="priority-text" :style="{ color: priorityColors[task.priority] }">
        ● <span class="task-priority">{{ priorityLabels[task.priority] }}</span>
      </span>
    </div>

    <TaskRename v-if="editing" :title="task.title"
      @save="emit('rename', task.id, $event)" @cancel="emit('edit', null)" />
    <h3 v-else class="task-title">{{ task.title }}</h3>
    <p>{{ task.description || 'Без описания' }}</p>
    <p class="task-assignee">Исполнитель: {{ formatAssignee(assignee) }}</p>
    <div v-if="showTags" class="tag-row">
      <span v-if="!tags.length" class="muted">Без тегов</span>
      <span v-for="tag in tags" :key="tag" class="tag">{{ tag }}</span>
    </div>

    <label class="form-field">
      Статус
      <TaskStatus :title="task.title" :status="task.status"
        @change-status="emit('change-status', task.id, $event)" />
    </label>
    <div class="controls card-actions">
      <ThemeBadge v-if="editing" />
      <BaseButton v-else class="secondary" @click="emit('edit', task.id)">Переименовать</BaseButton>
      <BaseButton class="danger" @click="emit('delete', task.id)">Удалить</BaseButton>
    </div>
  </article>
</template>

<style scoped>
.form-field { margin-top: auto }
.card-actions { margin-top: 0 }
.card-actions .btn { flex: 1; padding: 10px; font-size: 14px }
</style>
