import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';

type ContainerProps = ComponentPropsWithoutRef<'div'>;

export function Container({ className, children, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-7xl px-4 sm:px-gutter-lg md:px-section-sm lg:px-section-md',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
