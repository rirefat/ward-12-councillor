'use client';

import { useEffect, useId, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { buttonClasses } from '@/components/ui/Button';
import { EDITORIAL_MEDIA } from '@/data/media';
import type { Dictionary, JournalPhotoItem } from '@/i18n/types';

interface LightboxDialogProps {
  items: readonly JournalPhotoItem[];
  activeIndex: number | null;
  modalTitle: string;
  a11y: Dictionary['a11y'];
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxDialog({
  items,
  activeIndex,
  modalTitle,
  a11y,
  onClose,
  onNavigate,
}: LightboxDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    function handleNativeClose() {
      if (dialog) dialog.returnValue = '';
      onClose();
    }

    dialog.addEventListener('close', handleNativeClose);
    return () => {
      dialog.removeEventListener('close', handleNativeClose);
    };
  }, [onClose]);

  // Mandatory Safari / legacy fallback for light-dismiss when closedby="any" is unsupported.
  // Checks both pointerdown and pointerup outside the dialog box so drags onto backdrop don't dismiss.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === 'undefined') return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;

    function isOutside(event: PointerEvent, el: HTMLDialogElement) {
      const rect = el.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    }

    function handlePointerDown(event: PointerEvent) {
      if (!dialog) return;
      pressedOutside = isOutside(event, dialog);
    }

    function handlePointerUp(event: PointerEvent) {
      if (!dialog) return;
      if (pressedOutside && isOutside(event, dialog)) {
        dialog.close();
      }
      pressedOutside = false;
    }

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  // Keyboard arrow navigation inside open lightbox
  useEffect(() => {
    if (activeIndex === null) return;
    const currentIdx = activeIndex;

    function handleArrowKeys(event: KeyboardEvent) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate((currentIdx - 1 + items.length) % items.length);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate((currentIdx + 1) % items.length);
      }
    }

    window.addEventListener('keydown', handleArrowKeys);
    return () => window.removeEventListener('keydown', handleArrowKeys);
  }, [activeIndex, items.length, onNavigate]);

  const dialogExtraAttrs = { closedby: 'any' } as Record<string, string>;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="editorial-dialog w-full"
      {...dialogExtraAttrs}
    >
      {activeItem && activeIndex !== null ? (
        <div className="flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden rounded-md border border-light-outline-variant bg-light-surface">
          {/* Header */}
          <div className="flex items-center justify-between gap-gutter-md border-b border-light-outline-variant px-gutter-lg py-gutter-md">
            <h1
              id={titleId}
              className="font-label text-label-lg text-light-on-surface"
            >
              {modalTitle}
            </h1>
            <div className="flex items-center gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                {activeIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                aria-label={a11y.previousPhoto}
                className={buttonClasses('icon')}
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label={a11y.nextPhoto}
                className={buttonClasses('icon')}
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <form method="dialog">
                <button
                  type="submit"
                  autoFocus
                  aria-label={a11y.closePhotoViewer}
                  className={buttonClasses('icon')}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>

          {/* Image Frame */}
          <div className="flex max-h-[65dvh] items-center justify-center overflow-hidden bg-light-surface-container">
            <Image
              src={EDITORIAL_MEDIA[activeItem.image]}
              alt={activeItem.alt}
              sizes="(max-width: 768px) 95vw, 768px"
              placeholder="blur"
              className="max-h-[65dvh] w-auto object-contain"
            />
          </div>

          {/* Caption / Neighborhood Note */}
          <div className="p-gutter-lg">
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              {activeItem.note}
            </p>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
