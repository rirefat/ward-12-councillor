interface SkipLinkProps {
  label: string;
}

export function SkipLink({ label }: SkipLinkProps) {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-light-primary focus:px-gutter-lg focus:py-gutter-sm focus:font-label focus:text-label-lg focus:text-light-on-primary focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-light-on-surface"
    >
      {label}
    </a>
  );
}
