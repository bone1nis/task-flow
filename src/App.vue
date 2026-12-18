<script setup>
import { computed, onMounted, onUnmounted, provide, ref, shallowRef, watch } from 'vue'
import { storeToRefs } from 'pinia'
import BasePanel from './components/BasePanel.vue'
import LegacyLogger from './components/LegacyLogger.vue'
import ModernLogger from './components/ModernLogger.vue'
import TaskBoard from './components/TaskBoard.vue'
import TaskForm from './components/TaskForm.vue'
import TaskStats from './components/TaskStats.vue'
import TaskTable from './components/TaskTable.vue'
import TaskToolbar from './components/TaskToolbar.vue'
import ThemeBadge from './components/ThemeBadge.vue'
import { teamMembers } from './data/seedTasks'
import { priorityLabels, priorityColors } from './data/taskOptions'
import { showTags } from './sharedState'
import { useTaskStore } from './stores/taskStore'

const store = useTaskStore()
const { tasks } = storeToRefs(store)
const teamName = ref('Команда Альфа')
const theme = ref('dark')
const currentView = shallowRef(TaskBoard)
const listVisible = ref(true)
const dialog = ref(null)
const taskFormRef = ref(null)

watch(teamName, (name, previous) => {
  console.log(`Название команды: «${previous}» → «${name}»`)
})

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

provide('theme', theme)
provide('toggleTheme', toggleTheme)

const search = ref('')
const status = ref('all')
const assignee = ref('all')
const sort = ref('default')
const priorityRank = { low: 1, medium: 2, high: 3 }

const filteredTasks = computed(() => {
  const query = search.value.trim().toLowerCase()
  const result = tasks.value.filter(task => {
    const member = String(task.assigneeId ?? 'none')
    return task.title.toLowerCase().includes(query)
      && (status.value === 'all' || status.value === task.status)
      && (assignee.value === 'all' || assignee.value === member)
  })

  if (sort.value === 'default') return result

  const [field, direction] = sort.value.split('-')
  return result.sort((a, b) => {
    const order = field === 'title'
      ? a.title.localeCompare(b.title, 'ru')
      : priorityRank[a.priority] - priorityRank[b.priority]
    return direction === 'asc' ? order : -order
  })
})

function resetFilters() {
  search.value = ''
  status.value = 'all'
  assignee.value = 'all'
  sort.value = 'default'
}

function formatAssignee(member) {
  return member?.name ?? 'Без исполнителя'
}

function openForm() {
  dialog.value.showModal()
  taskFormRef.value.focusTitle()
}

function addTask(draft) {
  store.addTask(draft)
  resetFilters()
  listVisible.value = true
  dialog.value.close()
}

function handleShortcut(event) {
  if (event.altKey && event.code === 'KeyN') {
    event.preventDefault()
    openForm()
  }
}

onMounted(() => window.addEventListener('keydown', handleShortcut))
onUnmounted(() => window.removeEventListener('keydown', handleShortcut))
</script>

<template>
  <div class="app-frame" :data-theme="theme">
    <header class="topbar">
      <div class="topbar-inner">
        <span class="logo-mark">TF</span>
        <div class="team">
          <strong>TaskFlow</strong>
          <small>{{ teamName }}</small>
        </div>
        <span class="topbar-caption">Учебный проект · Vue 3</span>
        <ThemeBadge />
      </div>
    </header>

    <main class="shell">
      <section class="hero">
        <div>
          <p class="eyebrow">МЕНЕДЖЕР ЗАДАЧ</p>
          <h1>Дела команды — в одном месте</h1>
          <label class="lead team-field">
            Название команды
            <input v-model="teamName" maxlength="40" class="input" />
          </label>
        </div>
        <div class="hero-icon" aria-hidden="true">✓</div>
      </section>

      <BasePanel class="stats-panel" aria-label="Статистика задач">
        <TaskStats />
      </BasePanel>

      <div class="controls list-heading">
        <BaseButton title="Новая задача (Alt + N)" @click="openForm">Новая задача</BaseButton>
        <BaseButton class="secondary" :aria-expanded="listVisible" aria-controls="team-tasks"
          @click="listVisible = !listVisible">
          {{ listVisible ? 'Скрыть список' : 'Показать список' }}
        </BaseButton>
      </div>

      <section id="team-tasks" v-show="listVisible" class="panel">
        <div class="section-heading controls">
          <h2>Задачи команды</h2>
          <span class="count-chip" aria-live="polite">Задач в списке · {{ filteredTasks.length }}</span>
          <div class="controls" role="group" aria-label="Вид списка">
            <BaseButton :class="{ secondary: currentView !== TaskBoard }"
              :aria-pressed="currentView === TaskBoard" @click="currentView = TaskBoard">Карточки</BaseButton>
            <BaseButton :class="{ secondary: currentView !== TaskTable }"
              :aria-pressed="currentView === TaskTable" @click="currentView = TaskTable">Таблица</BaseButton>
          </div>
        </div>

        <TaskToolbar
          v-model:search="search"
          v-model:status="status"
          v-model:assignee="assignee"
          v-model:sort="sort"
          :members="teamMembers"
          @reset="resetFilters"
        />

        <div v-if="!tasks.length" class="empty-state">
          <h2>Список пуст</h2>
          <BaseButton @click="openForm">Создать первую задачу</BaseButton>
        </div>
        <div v-else-if="!filteredTasks.length" class="empty-state">
          <h2>Ничего не найдено</h2>
          <BaseButton @click="resetFilters">Сбросить фильтры</BaseButton>
        </div>
        <template v-else>
          <div class="legend controls">
            Приоритет
            <span v-for="(label, key) in priorityLabels" :key="key">
              <span :style="{ color: priorityColors[key] }">●</span> {{ label }}
            </span>
          </div>
          <KeepAlive>
            <component
              :is="currentView"
              :tasks="filteredTasks"
              :members="teamMembers"
              :format-assignee="formatAssignee"
              @delete="store.removeTask"
              @change-status="store.changeStatus"
              @rename="store.updateTask"
            />
          </KeepAlive>
        </template>
      </section>

      <details class="examples">
        <summary>Учебные примеры Vue</summary>
        <p>Откройте консоль браузера и сравните два способа логирования.</p>
        <div class="controls">
          <LegacyLogger />
          <ModernLogger />
        </div>
        <p>Общее состояние панели и списка — теги {{ showTags ? 'видны' : 'скрыты' }}.</p>
      </details>
    </main>

    <footer class="footer">TaskFlow · учебный проект по Vue 3</footer>

    <dialog ref="dialog" aria-labelledby="form-heading">
      <BasePanel>
        <template #header>
          <h2 id="form-heading">Новая задача</h2>
          <BaseButton class="secondary" @click="dialog.close()">Закрыть</BaseButton>
        </template>
        <TaskForm ref="taskFormRef" :members="teamMembers" @add-task="addTask" />
        <template #footer>
          <BaseButton class="secondary" @click="taskFormRef.resetForm()">Очистить форму</BaseButton>
          <BaseButton type="submit" form="task-form">Добавить задачу</BaseButton>
        </template>
      </BasePanel>
    </dialog>
  </div>
</template>

<style scoped>
.app-frame {
  --low: #70d9af;
  --medium: #f5c86a;
  --high: #ff889a;
}
.hero { color: #e8efff }
.team { margin-right: auto; overflow-wrap: anywhere }
.logo-mark, .theme-badge { flex-shrink: 0 }
.stats-panel { padding: 0; border: 0; background: none }
.list-heading { margin-bottom: 18px }
.count-chip { margin-right: auto }
summary { cursor: pointer }
dialog { width: min(540px, 94vw); padding: 0; border: 0; border-radius: 22px; background: transparent; color: inherit }
dialog::backdrop { background: #070d19aa }
dialog .panel { margin: 0 }

[data-theme="light"] {
  --low: #166c54;
  --medium: #915405;
  --high: #b32949;
  background: #eef2fa;
  color: #17233a;
}
[data-theme="light"] :deep(:is(.topbar, .panel:not(.stats-panel), .stat, .task-card, .input)) {
  background: white;
  color: #17233a;
  border-color: #ccd6e5;
}
[data-theme="light"] :deep(.task-card.todo) { border-top-color: #5985d2 }
[data-theme="light"] :deep(.task-card.progress) { border-top-color: #daa034 }
[data-theme="light"] :deep(.task-card.done) { border-top-color: #389479 }
[data-theme="light"] :deep(:is(.muted, .legend, .stat span, .task-card p, .done h3, small, .topbar-caption, .empty-state, .footer)) {
  color: #445872;
}
[data-theme="light"] :deep(.error) { color: var(--high) }
@media (max-width: 680px) {
  .list-heading, .topbar-inner { font-size: 13px; gap: 8px }
  .list-heading .btn, .theme-badge { padding: 10px }
}
</style>
