# UBadge Badge

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Status and category label with an optional dot.

- Category：Basic
- Since：0.1.0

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

| Prop        | Type           | Default     | Description                                           |
| ----------- | -------------- | ----------- | ----------------------------------------------------- |
| `variant?`  | `BadgeVariant` | `'neutral'` | Semantic type.                                        |
| `dot?`      | `boolean`      | `false`     | Show only a status dot.                               |
| `label?`    | `string`       | `—`         | Text content.                                         |
| `value?`    | `number        | string`     | `—`                                                   | Numeric or short value; takes precedence over label. |
| `max?`      | `number`       | `99`        | Maximum number before showing `${max}+`.              |
| `showZero?` | `boolean`      | `false`     | Whether to show a zero value.                         |
| `hidden?`   | `boolean`      | `false`     | Whether to hide the badge.                            |
| `color?`    | `string`       | `—`         | Custom background color; text uses the inverse color. |

### Slots

| Slot      | Description     |
| --------- | --------------- |
| `default` | Custom content. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Max and visibility
- `NumbersDemo.en-US.vue`: NumbersDemo
