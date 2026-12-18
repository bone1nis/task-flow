import { ref } from 'vue'

export const showTags = ref(true)

export function toggleTags() {
  showTags.value = !showTags.value
}
