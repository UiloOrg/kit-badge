<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="example-row">
    <UBadge label="Default" />
    <UBadge variant="info" label="Beta" />
    <UBadge variant="success" label="Published" />
    <UBadge variant="warning" label="In review" />
    <UBadge variant="danger" label="Failed" />
    <UBadge variant="success" dot label="Running" />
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
