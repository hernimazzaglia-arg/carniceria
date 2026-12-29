import { useEffect, useState } from 'react';
import { Check, Copy, Wifi, X } from 'lucide-react';

interface WifiModalProps {
  open: boolean;
  network: string;
  password: string;
  onClose: () => void;
}

export function WifiModal({ open, network, password, onClose }: WifiModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setCopied(false);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
      return;
    } catch {
      // Fallback si el portapapeles está restringido
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = password;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wifi-modal-title"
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
            aria-label="Cerrar WiFi"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#9D9384] transition-colors duration-150 hover:bg-[#1E1A16] hover:text-[#F3EEE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B]"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>
        </div>

        <div className="-mt-6 flex flex-col items-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#273452] bg-[#161B2A] text-[#93C5FD]">
            <Wifi className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </div>

          <h2
            id="wifi-modal-title"
            className="font-display text-[26px] font-semibold leading-tight text-[#F6F1E7]"
          >
            WiFi
          </h2>

          <div className="mt-4 w-full space-y-3 text-left">
            <div className="rounded-xl border border-[#2E2720] bg-[#0B0A09] px-4 py-3">
              <p className="text-[11px] font-medium text-[#A69D8E]">
                Nombre de la red
              </p>
              <p className="mt-0.5 select-all text-[15px] font-semibold text-[#FAF5EC]">
                {network}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#2E2720] bg-[#0B0A09] px-4 py-3">
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#A69D8E]">
                  Contraseña
                </p>
                <p className="mt-0.5 select-all truncate text-[15px] font-semibold text-[#FAF5EC]">
                  {password}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B] ${
                  copied
                    ? 'border-[#2E5E3E] bg-[#15281C] text-[#4ADE80]'
                    : 'border-[#C9A05B]/60 bg-[#1B1610] text-[#EBD09B] hover:border-[#E0BF82] hover:bg-[#C9A05B] hover:text-[#0B0A09]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-5 min-h-[44px] w-full cursor-pointer rounded-xl border border-[#2C251E] bg-[#181512] px-5 py-2.5 text-sm font-medium text-[#CFC6B8] transition-colors duration-150 hover:border-[#40362C] hover:text-[#F3EEE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B]"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
