<script setup>
import { statusLabels } from '../data/taskOptions'
import { showTags, toggleTags } from '../sharedState'

defineProps({
  search: { type: String, default: '' },
  status: { type: String, default: 'all' },
  assignee: { type: String, default: 'all' },
  sort: { type: String, default: 'default' },
  members: { type: Array, default: () => [] }
})

const emit = defineEmits(['update:search', 'update:status', 'update:assignee', 'update:sort', 'reset'])
</script>

<template>
  <div class="task-toolbar controls">
    <input type="search" class="input" aria-label="Поиск по названию" placeholder="Поиск по названию"
      :value="search" @input="emit('update:search', $event.target.value)" />

    <select class="input" aria-label="Статус" :value="status" @change="emit('update:status', $event.target.value)">
      <option value="all">Все статусы</option>
      <option v-for="(label, value) in statusLabels" :key="value" :value="value">{{ label }}</option>
    </select>

    <select class="input" aria-label="Исполнитель" :value="assignee" @change="emit('update:assignee', $event.target.value)">
      <option value="all">Все исполнители</option>
      <option v-for="member in members" :key="member.id" :value="member.id">{{ member.name }}</option>
      <option value="none">Без исполнителя</option>
    </select>

    <select class="input" aria-label="Сортировка" :value="sort" @change="emit('update:sort', $event.target.value)">
      <option value="default">Исходный порядок</option>
      <option value="title-asc">Название А–Я</option>
      <option value="title-desc">Название Я–А</option>
      <option value="priority-desc">Приоритет ↓</option>
      <option value="priority-asc">Приоритет ↑</option>
    </select>

    <BaseButton class="secondary" @click="emit('reset')">Сбросить фильтры</BaseButton>
    <BaseButton class="secondary tags-toggle" :aria-pressed="showTags" @click="toggleTags">
      {{ showTags ? 'Скрыть теги' : 'Показать теги' }}
    </BaseButton>
  </div>
</template>

<style scoped>
.task-toolbar { margin-bottom: 20px; font-size: 14px }
.input { flex: 1 1 auto; min-width: 0 }
input.input { flex: 2 1 180px }
@media (max-width: 680px) {
  .input, .btn { flex: 1 1 100% }
}
</style>
