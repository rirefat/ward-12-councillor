import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'icon';

const BASE_CLASSES =
  'inline-flex items-center justify-center rounded-full font-label transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'min-h-11 bg-light-primary text-light-on-primary px-gutter-xl py-3 text-label-lg hover:bg-primary-30',
  secondary:
    'min-h-11 bg-light-surface-container-low text-light-primary border border-light-outline-variant px-gutter-lg py-3 text-label-lg hover:bg-light-surface hover:border-light-primary',
  icon: 'w-11 h-11 bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container',
};

export function buttonClasses(variant: ButtonVariant = 'primary', className?: string) {
  return cn(BASE_CLASSES, VARIANT_CLASSES[variant], className);
}
