<template>
  <section class="panel">
    <header v-if="$slots.header" class="section-heading controls">
      <slot name="header" />
    </header>
    <slot>
      <p class="muted">Нет данных для отображения</p>
    </slot>
    <footer v-if="$slots.footer" class="controls">
      <slot name="footer" />
    </footer>
  </section>
</template>

<style scoped>
footer { margin-top: 20px }
@media (max-width: 480px) {
  footer :slotted(.btn) { width: 100% }
}
</style>
