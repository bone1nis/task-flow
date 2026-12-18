<script setup>
import { useLogger } from '../composables/useLogger.js'

const { logAction } = useLogger()
</script>

<template>
  <BaseButton @click="logAction('Нажатие кнопки')">Проверить composable</BaseButton>
</template>
