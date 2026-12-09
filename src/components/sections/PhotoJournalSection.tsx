'use client';

import { useCallback, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { LightboxDialog } from '@/components/ui/LightboxDialog';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { Dictionary } from '@/i18n/types';

interface PhotoJournalSectionProps {
  journal: Dictionary['journal'];
  a11y: Dictionary['a11y'];
}

export function PhotoJournalSection({
  journal,
  a11y,
}: PhotoJournalSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const handleNavigate = useCallback((nextIndex: number) => {
    setActiveIndex(nextIndex);
  }, []);

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="border-y border-light-outline-variant bg-light-surface-container py-section-md md:py-section-lg"
    >
      <Container>
        <div className="mb-section-sm flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div id="journal-heading">
            <SectionHeader eyebrow={journal.eyebrow} title={journal.title} />
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
            {journal.hint}
          </p>
        </div>

        {/* Responsive Masonry Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-gutter-lg space-y-gutter-lg">
          {journal.items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${a11y.viewPhotoPrefix} ${item.caption}`}
              className="group block w-full break-inside-avoid cursor-pointer overflow-hidden rounded-md border border-light-outline-variant bg-light-surface-container-low text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <EditorialImage
                mediaKey={item.image}
                alt={item.alt}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 48vw, 31vw"
                roundedClass="rounded-none"
                hoverZoom="card"
              />
              <div className="p-gutter-md">
                <p className="font-body text-body-sm text-light-on-surface-variant transition-colors duration-state-change group-hover:text-light-on-surface">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </Container>

      <LightboxDialog
        items={journal.items}
        activeIndex={activeIndex}
        modalTitle={journal.modalTitle}
        a11y={a11y}
        onClose={handleClose}
        onNavigate={handleNavigate}
      />
    </section>
  );
}
