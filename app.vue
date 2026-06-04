<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} | Roller Entsorgen Deutschland` : 'Roller Entsorgen Deutschland | Kostenlose Roller & Motorrad Entsorgung'
  },
})
</script>
