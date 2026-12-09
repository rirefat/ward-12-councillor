import { cn } from '@/lib/cn';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  titleSize?: 'display-md' | 'headline-lg';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  titleSize = 'display-md',
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-gutter-xs', className)}>
      <span className="font-label text-label-md text-light-primary">{eyebrow}</span>
      <h2
        className={cn(
          'text-light-on-surface text-balance',
          titleSize === 'display-md'
            ? 'font-display text-display-md-fluid'
            : 'font-headline text-headline-lg',
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-gutter-xs font-body text-body-md text-light-on-surface-variant text-pretty">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
