<script>
import logMixin from '../mixins/logMixin.js'

export default {
  mixins: [logMixin]
}
</script>

<template>
  <BaseButton @click="logAction('Нажатие кнопки')">Проверить mixin</BaseButton>
</template>
