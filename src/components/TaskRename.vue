<script setup>
import { onMounted, ref } from 'vue'

const props = defineProps({ title: { type: String, required: true } })
const emit = defineEmits(['save', 'cancel'])
const input = ref(null)
const draft = ref(props.title)
const error = ref('')

onMounted(() => input.value.select())

function save() {
  const title = draft.value.trim()
  if (!title) {
    error.value = 'Название не может быть пустым.'
    input.value.focus()
    return
  }
  emit('save', title)
}
</script>

<template>
  <form class="rename-form" @submit.prevent="save" @keydown.esc="emit('cancel')">
    <input ref="input" v-model="draft" class="input" aria-label="Новое название"
      :aria-invalid="!!error" @input="error = ''" />
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <div class="controls">
      <BaseButton type="submit">Сохранить</BaseButton>
      <BaseButton class="secondary" @click="emit('cancel')">Отмена</BaseButton>
    </div>
  </form>
</template>
