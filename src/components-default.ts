import type { Props as UBadgeProps, Slots as UBadgeSlots } from './UBadge.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UBadge?: UiloComponentDefault<UBadgeProps, object, UBadgeSlots>;
  }
}
