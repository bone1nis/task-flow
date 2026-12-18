<script setup>
import { inject, ref } from 'vue'

const theme = inject('theme', ref('dark'))
const toggleTheme = inject('toggleTheme', null)
</script>

<template>
  <BaseButton class="secondary theme-badge" :disabled="!toggleTheme" @click="toggleTheme">
    {{ theme === 'dark' ? 'Светлая тема' : 'Тёмная тема' }}
  </BaseButton>
</template>
