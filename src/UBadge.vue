<script lang="ts">
/**
 * 徽标语义。
 * @en Badge semantic.
 */
export type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

/** 徽标属性。 */
export interface Props {
  /**
   * 语义类型。
   * @default 'neutral'
   */
  variant?: BadgeVariant;
  /**
   * 只显示状态圆点。
   * @default false
   */
  dot?: boolean;
  /** 文本内容。 */
  label?: string;
  /**
   * 数值或短文本；设置后优先于 label。
   * @en Numeric or short value; takes precedence over label.
   */
  value?: number | string;
  /**
   * 数字上限，超出显示 `${max}+`。
   * @default 99
   * @en Maximum number before showing `${max}+`.
   */
  max?: number;
  /**
   * value 为 0 时是否显示。
   * @default false
   * @en Whether to show a zero value.
   */
  showZero?: boolean;
  /**
   * 是否隐藏。
   * @default false
   * @en Whether to hide the badge.
   */
  hidden?: boolean;
  /**
   * 自定义背景色；文字使用反色。
   * @en Custom background color; text uses the inverse color.
   */
  color?: string;
  /**
   * 原生悬停提示文本。
   * @en Native hover title.
   */
  title?: string;
}

/** 徽标插槽。 */
export interface Slots {
  /** 自定义内容。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  variant: 'neutral',
  dot: false,
  label: '',
  max: 99,
  showZero: false,
  hidden: false,
  title: '',
});
const props = useComponentProps('UBadge', rawProps);

defineSlots<Slots>();

const displayValue = computed(() => {
  if (props.dot || props.value === undefined) return '';
  if (props.value === 0 && !props.showZero) return '';
  if (typeof props.value === 'number' && props.value > props.max) return `${props.max}+`;
  return String(props.value);
});

const customStyle = computed(() =>
  props.color
    ? { backgroundColor: props.color, color: 'var(--uilo-color-text-inverse)' }
    : undefined,
);
</script>

<template>
  <span
    v-if="!hidden"
    class="u-badge"
    :class="[`u-badge--${variant}`, { 'u-badge--dot': dot }]"
    :style="customStyle"
    :title="title || undefined"
    v-bind="{
      ...(dot && label ? { 'aria-label': label } : {}),
      ...(dot && !label ? { 'aria-hidden': 'true' } : {}),
    }"
  >
    <span v-if="dot" class="u-badge__dot" aria-hidden="true" />
    <template v-else-if="displayValue">{{ displayValue }}</template>
    <template v-else
      ><slot>{{ label }}</slot></template
    >
  </span>
</template>

<style scoped>
.u-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  height: var(--uilo-size-20);
  padding: 0 var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-none);
  white-space: nowrap;
}

.u-badge--neutral {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
}

.u-badge--info {
  background: var(--uilo-color-state-info-bg);
  color: var(--uilo-color-state-info-fg);
}

.u-badge--success {
  background: var(--uilo-color-state-success-bg);
  color: var(--uilo-color-state-success-fg);
}

.u-badge--warning {
  background: var(--uilo-color-state-warning-bg);
  color: var(--uilo-color-state-warning-fg);
}

.u-badge--danger {
  background: var(--uilo-color-state-danger-bg);
  color: var(--uilo-color-state-danger-fg);
}

.u-badge--dot {
  width: var(--uilo-size-8);
  height: var(--uilo-size-8);
  padding: 0;
  background: transparent;
}

.u-badge__dot {
  width: var(--uilo-size-8);
  height: var(--uilo-size-8);
  border-radius: var(--uilo-radius-full);
  background: currentcolor;
}

.u-badge--dot.u-badge--success {
  color: var(--uilo-color-state-success);
}

.u-badge--dot.u-badge--warning {
  color: var(--uilo-color-state-warning);
}

.u-badge--dot.u-badge--danger {
  color: var(--uilo-color-state-danger);
}

.u-badge--dot.u-badge--info {
  color: var(--uilo-color-state-info);
}

.u-badge--dot.u-badge--neutral {
  color: var(--uilo-color-text-muted);
}
</style>
