<script setup lang="ts">
definePage({
  meta: {
    guard: 'keys',
  },
})
</script>

<template>
  {{ $route.meta }}

  <RouterView />
</template>
