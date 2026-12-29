import { useEffect } from 'react';
import { ArrowUpRight, MapPin, X } from 'lucide-react';
import type { BranchLocation } from '../config/links';
import { ActionIcon } from './ActionIcons';

interface BranchesModalProps {
  open: boolean;
  branches: BranchLocation[];
  whatsappUrl: string;
  onClose: () => void;
}

export function BranchesModal({
  open,
  branches,
  whatsappUrl,
  onClose,
}: BranchesModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="branches-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#2C251E] bg-[#12100E] p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#221D18] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#4D2621] bg-[#261412] text-[#F28477]">
              <MapPin className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <h2
                id="branches-modal-title"
                className="font-display text-[26px] font-semibold leading-none text-[#F6F1E7]"
              >
                Sucursales
              </h2>
              <p className="mt-1 text-xs text-[#B3AA9C]">Buenos Aires, CABA</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar sucursales"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#9D9384] transition-colors duration-150 hover:bg-[#1E1A16] hover:text-[#F3EEE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B]"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>
        </div>

        <ul className="mt-4 space-y-3">
          {branches.map((branch) => (
            <li
              key={branch.id}
              className="flex flex-col gap-3 rounded-xl border border-[#26201A] bg-[#161310] p-4"
            >
              <div className="min-w-0">
                <p className="text-[15px] font-semibold text-[#F3EEE4]">
                  {branch.address}
                </p>
                <p className="mt-0.5 text-xs text-[#B3AA9C]">{branch.city}</p>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <a
                  href={branch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#C9A05B]/50 bg-[#1D1710] px-3 py-2 text-xs font-medium text-[#EBD09B] transition-colors duration-150 hover:border-[#E0BF82] hover:bg-[#C9A05B] hover:text-[#0B0A09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B]"
                >
                  <span>Ver en Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Escribir por WhatsApp a ${branch.address}`}
                  className="group inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#244630] bg-[#15281C] px-3 py-2 text-xs font-semibold text-[#F3EEE4] transition-[background-color,border-color,transform] duration-150 hover:border-[#346846] hover:bg-[#1B3424] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B]"
                >
                  <ActionIcon
                    id="whatsapp"
                    className="h-4 w-4 shrink-0 text-[#4ADE80]"
                  />
                  <span>WhatsApp</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[#9AD9B0] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 min-h-[44px] w-full cursor-pointer rounded-xl border border-[#2C251E] bg-[#181512] px-5 py-2.5 text-sm font-medium text-[#CFC6B8] transition-colors duration-150 hover:border-[#40362C] hover:text-[#F3EEE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B]"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
