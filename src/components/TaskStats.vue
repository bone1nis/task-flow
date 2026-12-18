<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useTaskStore } from '../stores/taskStore'

const { total, active, done } = storeToRefs(useTaskStore())
const percent = computed(() => total.value ? Math.round(done.value / total.value * 100) : 0)
</script>

<template>
  <div class="stats">
    <div class="stat"><strong>{{ total }}</strong><span>Всего</span></div>
    <div class="stat"><strong>{{ active }}</strong><span>Активные</span></div>
    <div class="stat"><strong>{{ done }}</strong><span>Выполнено · {{ percent }}%</span></div>
  </div>
</template>

<style scoped>
@media (max-width: 480px) {
  .stats { gap: 6px }
  .stat { padding: 10px 4px; text-align: center }
  .stat span { font-size: 12px }
}
</style>
