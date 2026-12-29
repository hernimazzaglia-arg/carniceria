import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ActionIcon } from './ActionIcons';

interface WhatsAppDemoModalProps {
  open: boolean;
  whatsappUrl: string;
  onClose: () => void;
}

export function WhatsAppDemoModal({
  open,
  whatsappUrl,
  onClose,
}: WhatsAppDemoModalProps) {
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
      aria-labelledby="whatsapp-demo-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#2C251E] bg-[#12100E] p-6 text-center shadow-2xl"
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
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#244630] bg-[#15281C] text-[#4ADE80]">
            <ActionIcon id="whatsapp" className="h-6 w-6" />
          </div>

          <h2
            id="whatsapp-demo-title"
            className="font-display text-[28px] font-semibold leading-tight text-[#F6F1E7]"
          >
            WhatsApp del negocio
          </h2>

          <div className="mt-3.5 space-y-3 text-left text-[14.5px] leading-relaxed text-[#D4CCC0]">
            <p>
              Este botón conecta directamente con el WhatsApp oficial de tu negocio para que tus clientes te escriban en un toque.
            </p>
            <p>
              Además, podemos conectarlo a una automatización para que funcione en piloto automático las <span className="font-semibold text-[#F6F1E7]">24 horas, los 7 días</span>: atiende consultas al instante, envía precios, informa horarios o sucursales y toma pedidos sin que pierdas ninguna venta.
            </p>
          </div>

          <div className="mt-6 w-full space-y-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#2E5E3E] bg-[#15281C] px-5 py-2.5 text-sm font-semibold text-[#F6F1E7] transition-[background-color,border-color,transform] duration-150 hover:border-[#3F7F54] hover:bg-[#1B3424] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B]"
            >
              <ActionIcon id="whatsapp" className="h-5 w-5 shrink-0 text-[#4ADE80]" />
              <span>Hablar con el desarrollador</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#9AD9B0] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] w-full cursor-pointer rounded-xl border border-[#2C251E] bg-[#181512] px-5 py-2 text-sm font-medium text-[#CFC6B8] transition-colors duration-150 hover:border-[#40362C] hover:text-[#F3EEE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B]"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
