<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="example-row">
    <UBadge :value="8" />
    <UBadge :value="120" />
    <UBadge :value="0" show-zero />
    <UBadge :value="3" color="#6366f1" />
    <UBadge dot variant="success" label="Running" />
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
