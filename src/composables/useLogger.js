export function useLogger() {
  function logAction(action) {
    console.log('[Composable]', action)
  }

  return { logAction }
}
