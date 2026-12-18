<script setup>
import { ref, onMounted, onUpdated, onUnmounted } from 'vue'
import { priorityLabels } from '../data/taskOptions'

defineProps({
  members: { type: Array, default: () => [] }
})

const emit = defineEmits(['add-task'])
const titleInput = ref(null)
const title = ref('')
const description = ref('')
const priority = ref('medium')
const assigneeId = ref(null)
const error = ref('')

function focusTitle() {
  titleInput.value?.focus()
}

function resetForm() {
  title.value = ''
  description.value = ''
  priority.value = 'medium'
  assigneeId.value = null
  error.value = ''
  focusTitle()
}

function submitTask() {
  if (!title.value.trim()) {
    error.value = 'Введите название задачи'
    focusTitle()
    return
  }

  emit('add-task', {
    title: title.value.trim(),
    description: description.value.trim(),
    priority: priority.value,
    assigneeId: assigneeId.value
  })
  resetForm()
}

function handleKeydown(event) {
  if (event.target.form !== titleInput.value?.form) return
  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
    event.preventDefault()
    submitTask()
  }
}

onMounted(() => {
  focusTitle()
  window.addEventListener('keydown', handleKeydown)
})

onUpdated(() => {
  console.log('[TaskForm] DOM обновлён')
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})

defineExpose({ resetForm, focusTitle })
</script>

<template>
  <form id="task-form" class="task-form" novalidate @submit.prevent="submitTask">
    <div class="form-field">
      <div class="controls">
        <label for="task-title">Название задачи</label>
        <BaseButton class="secondary" @click="focusTitle">Фокус на ввод</BaseButton>
      </div>
      <input
        id="task-title"
        ref="titleInput"
        v-model="title"
        class="input"
        placeholder="Что нужно сделать?"
        required
        :aria-invalid="!!error"
        :aria-describedby="error ? 'task-title-error' : undefined"
        @input="error = ''"
      />
      <p v-if="error" id="task-title-error" class="error" role="alert">{{ error }}</p>
    </div>

    <label class="form-field">
      Описание
      <textarea
        v-model="description"
        class="input"
        rows="3"
        placeholder="Добавьте подробности"
      ></textarea>
    </label>

    <div class="controls">
      <label class="form-field">
        Приоритет
        <select v-model="priority" class="input">
          <option v-for="(label, value) in priorityLabels" :key="value" :value="value">
            {{ label }}
          </option>
        </select>
      </label>
      <label class="form-field">
        Исполнитель
        <select v-model="assigneeId" class="input">
          <option :value="null">Без исполнителя</option>
          <option v-for="member in members" :key="member.id" :value="member.id">
            {{ member.name }}
          </option>
        </select>
      </label>
    </div>
  </form>
</template>
