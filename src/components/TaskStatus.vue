<script setup>
import { statusLabels } from '../data/taskOptions'

defineProps({
  title: { type: String, required: true },
  status: { type: String, required: true }
})

const emit = defineEmits(['change-status'])
</script>

<template>
  <select class="input" :aria-label="`Статус задачи «${title}»`" :value="status"
    @change="emit('change-status', $event.target.value)">
    <option v-for="(label, value) in statusLabels" :key="value" :value="value">{{ label }}</option>
  </select>
</template>
