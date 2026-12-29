import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { BiolinkItem } from '../config/links';
import { ActionIcon, getIconBadgeClasses } from './ActionIcons';

interface PendingLinkModalProps {
  item: BiolinkItem | null;
  onClose: () => void;
}

export function PendingLinkModal({ item, onClose }: PendingLinkModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const title = item.modalTitle ?? item.label;
  const message =
    item.modalMessage ??
    `Este acceso está listo para vincularse. Una vez cargado el enlace oficial, llevará directamente a ${item.label}.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pending-link-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-[#2C251E] bg-[#12100E] p-6 text-center shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar aviso"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#9D9384] transition-colors duration-150 hover:bg-[#1E1A16] hover:text-[#F3EEE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B]"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>
        </div>

        <div className="-mt-6 flex flex-col items-center">
          <div
            className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl border ${getIconBadgeClasses(item.id)}`}
          >
            <ActionIcon id={item.id} className="h-6 w-6" />
          </div>

          <h2
            id="pending-link-title"
            className="font-display text-[28px] font-semibold leading-tight text-[#F3EEE4]"
          >
            {title}
          </h2>

          <p className="mt-3 max-w-[30ch] text-[15px] leading-relaxed text-[#CFC6B8]">
            {message}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="mt-6 min-h-[44px] w-full cursor-pointer rounded-xl border border-[#C9A05B]/55 bg-[#1B1610] px-5 py-2.5 text-sm font-medium text-[#EBD09B] transition-colors duration-150 hover:border-[#E0BF82] hover:bg-[#241D14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B]"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
