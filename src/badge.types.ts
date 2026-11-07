/** 徽标语义。 */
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
}

/** 徽标插槽。 */
export interface Slots {
  /** 自定义内容。 */
  default: () => unknown;
}
