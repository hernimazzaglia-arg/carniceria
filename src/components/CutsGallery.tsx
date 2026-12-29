import { useState } from 'react';
import { ArrowUpRight, Flame } from 'lucide-react';
import type { MeatCutShowcase } from '../config/links';

interface CutsGalleryProps {
  cuts: MeatCutShowcase[];
}

export function CutsGallery({ cuts }: CutsGalleryProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const wideCut = cuts[0];
  const secondaryCuts = cuts.slice(1);

  const renderCard = (cut: MeatCutShowcase, aspectClass: string, isWide: boolean) => {
    const hasError = failedImages[cut.id];

    return (
      <a
        key={cut.id}
        href={cut.recipeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${cut.title} — ${cut.subtitle}`}
        className="group flex w-full flex-col overflow-hidden rounded-xl border border-[#332A20] bg-[#14110E] text-left transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C9A05B]/80 hover:shadow-[0_14px_30px_-14px_rgba(201,160,91,0.28)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B]"
      >
        <div className={`relative w-full overflow-hidden bg-[#0B0A09] ${aspectClass}`}>
          {hasError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1A1511] via-[#12100E] to-[#0B0A09] p-4 text-center">
              <Flame className="h-6 w-6 text-[#C9A05B]/80" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-display text-lg font-medium text-[#F3EEE4]">{cut.title}</span>
            </div>
          ) : (
            <img
              src={cut.imageUrl}
              alt={cut.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [cut.id]: true,
                }))
              }
              className={`h-full w-full object-cover contrast-[1.07] saturate-[1.14] transition-transform duration-500 ease-out ${
                isWide
                  ? 'object-[50%_58%] group-hover:scale-[1.04]'
                  : 'scale-[1.03] object-[50%_60%] group-hover:scale-[1.08]'
              }`}
            />
          )}

          {/* Indicador discreto de enlace cliqueable */}
          <span
            aria-hidden="true"
            className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-lg border border-[#C9A05B]/55 bg-black/60 text-[#E8CFA0] backdrop-blur-xs transition-colors duration-200 group-hover:border-[#E0BF82] group-hover:bg-[#C9A05B] group-hover:text-[#0B0A09]"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
          </span>
        </div>

        {/* Texto fuera de la foto para que la carne se vea completa y nítida */}
        <div
          className={`flex gap-2 border-t border-[#241E18] px-3.5 py-3 ${
            isWide
              ? 'flex-col sm:flex-row sm:items-center sm:justify-between'
              : 'flex-col'
          }`}
        >
          <p
            className={`font-display font-semibold leading-tight text-[#F6F1E7] ${
              isWide ? 'text-[21px] sm:text-[23px]' : 'text-[18px] sm:text-[19px]'
            }`}
          >
            {cut.title}
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium tracking-[0.02em] text-[#E0BF82] underline decoration-[#C9A05B]/45 underline-offset-4 transition-colors duration-200 group-hover:text-[#F6DFB0] group-hover:decoration-[#E0BF82]">
            <span>{cut.subtitle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
          </span>
        </div>
      </a>
    );
  };

  return (
    <div className="space-y-3.5">
      {wideCut ? renderCard(wideCut, 'aspect-[16/9]', true) : null}
      {secondaryCuts.length > 0 ? (
        <div className="grid grid-cols-2 gap-3.5">
          {secondaryCuts.map((cut) => renderCard(cut, 'aspect-[4/3]', false))}
        </div>
      ) : null}
    </div>
  );
}
