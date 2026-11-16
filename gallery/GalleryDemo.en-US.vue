<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="gallery-badges">
    <UBadge label="Default" />
    <UBadge variant="success" label="Published" />
    <UBadge variant="danger" label="Failed" />
    <UBadge :value="12" />
  </div>
</template>

<style scoped>
.gallery-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
