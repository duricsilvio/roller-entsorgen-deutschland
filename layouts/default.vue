<template>
  <div class="min-h-screen flex flex-col">
    <LayoutHeader />
    <main class="flex-grow">
      <slot />
    </main>
    <LayoutFooter />
    <LayoutMobileFloatingCTA />
    <!-- Spacer so the floating mobile CTA never covers footer links -->
    <div class="h-20 lg:hidden" aria-hidden="true"></div>
  </div>
</template>

<script setup lang="ts">
</script>
