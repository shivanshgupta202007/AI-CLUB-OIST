import { useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { TravelStory } from '../types/travel';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { DestinationVisual } from './DestinationVisual';

interface StoryReaderModalProps {
  story: TravelStory | null;
  onClose: () => void;
  onExploreRelatedDestination: (destinationId: string) => void;
}

export function StoryReaderModal({
  story,
  onClose,
  onExploreRelatedDestination,
}: StoryReaderModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLElement | null>(null);

  const { isClosing, requestClose, closeImmediatelyAnd } = useModalBehavior({
    isOpen: Boolean(story),
    onClose,
    dialogRef,
    initialFocusRef: closeButtonRef,
  });

  if (!story) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#102C25]/70 p-4 backdrop-blur-sm md:p-6 ${
        isClosing ? 'animate-backdrop-out' : 'animate-backdrop-in'
      }`}
      role="presentation"
      onClick={requestClose}
    >
      <article
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="story-modal-title"
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] bg-[#F7F5EF] text-[#242A26] shadow-2xl ${
          isClosing ? 'animate-modal-out' : 'animate-modal-in'
        }`}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={requestClose}
          aria-label={`Close article: ${story.title}`}
          className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#102C25]/80 text-[#FFFFFF] backdrop-blur-sm transition-all hover:bg-[#102C25] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <div className="relative h-56 w-full sm:h-68">
          <DestinationVisual visual={story.visual} priority />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#102C25]/85 via-[#102C25]/25 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 text-[#FFFFFF] md:px-8 md:py-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A0B69D]">
              <span>{story.category}</span>
              <span aria-hidden="true">·</span>
              <span>{story.location}</span>
              <span aria-hidden="true">·</span>
              <span>{story.readTime}</span>
            </div>
            <h2
              id="story-modal-title"
              className="mt-1.5 font-serif text-2xl font-semibold text-[#FFFFFF] md:text-3xl"
            >
              {story.title}
            </h2>
          </div>
        </div>

        <div className="p-5 md:p-8">
          <p className="text-xs font-medium text-[#777D75]">
            By {story.author} · WANDERLY Dispatch
          </p>

          <p className="mt-4 font-serif text-lg leading-relaxed text-[#173D32]">
            {story.excerpt}
          </p>

          <div className="mt-4 space-y-4 border-t border-[#173D32]/12 pt-4 text-sm leading-relaxed text-[#242A26] md:text-base">
            {story.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-[#173D32]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() =>
                closeImmediatelyAnd(() =>
                  onExploreRelatedDestination(story.relatedDestinationId)
                )
              }
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#173D32] px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-all hover:bg-[#102C25] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
            >
              <span>Explore Destination Guide</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={requestClose}
              className="min-h-[44px] rounded-full border border-[#173D32]/20 px-5 py-2.5 text-sm font-semibold text-[#173D32] transition-all hover:bg-[#173D32]/5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
            >
              Close Story
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
