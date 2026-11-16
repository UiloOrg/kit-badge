<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="gallery-badges">
    <UBadge label="默认" />
    <UBadge variant="success" label="已发布" />
    <UBadge variant="danger" label="失败" />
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
