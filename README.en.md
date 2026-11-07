# UBadge Badge

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Status and category label with an optional dot.

- Category：Basic
- Since：0.1.0
- Docs：[badge](../../../docs/en/components/badge.md)

## Install

```bash
pnpm add @uilo/kit-badge
```

Import styles：

```ts
import '@uilo/kit-badge/style.css';
```

## Usage

```vue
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
```

## API

### Props

| Prop       | Type           | Default     | Description             |
| ---------- | -------------- | ----------- | ----------------------- |
| `variant?` | `BadgeVariant` | `'neutral'` | Semantic type.          |
| `dot?`     | `boolean`      | `false`     | Show only a status dot. |
| `label?`   | `string`       | `—`         | Text content.           |

### Slots

| Slot      | Description     |
| --------- | --------------- |
| `default` | Custom content. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
