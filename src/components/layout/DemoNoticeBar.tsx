import { Container } from '@/components/ui/Container';

interface DemoNoticeBarProps {
  demoNotice: string;
  tagline: string;
}

export function DemoNoticeBar({ demoNotice, tagline }: DemoNoticeBarProps) {
  return (
    <div className="bg-light-surface-container border-b border-light-outline-variant py-gutter-xs">
      <Container className="flex flex-wrap items-center justify-between gap-x-gutter-md gap-y-gutter-xs">
        <p className="font-label text-label-md text-light-on-surface-variant">
          {demoNotice}
        </p>
        <span className="hidden sm:inline font-label text-label-md text-light-primary">
          {tagline}
        </span>
      </Container>
    </div>
  );
}
