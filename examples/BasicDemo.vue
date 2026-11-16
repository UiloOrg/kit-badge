<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
</script>

<template>
  <div class="example-row">
    <UBadge label="默认" />
    <UBadge variant="info" label="内测" />
    <UBadge variant="success" label="已发布" />
    <UBadge variant="warning" label="审核中" />
    <UBadge variant="danger" label="失败" />
    <UBadge variant="success" dot label="运行中" />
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
