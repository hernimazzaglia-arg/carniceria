/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, Flame, Share2 } from 'lucide-react';
import { BiolinkButton } from './components/BiolinkButton';
import { BranchesModal } from './components/BranchesModal';
import { CutsGallery } from './components/CutsGallery';
import { PendingLinkModal } from './components/PendingLinkModal';
import { TransferModal } from './components/TransferModal';
import { WhatsAppDemoModal } from './components/WhatsAppDemoModal';
import { WifiModal } from './components/WifiModal';
import {
  BIOLINKS,
  BRANCHES,
  BRAND,
  MEAT_CUTS,
  TRANSFER_ALIAS,
  WHATSAPP_URL,
  WIFI_INFO,
  type BiolinkItem,
} from './config/links';

export default function App() {
  const [pendingItem, setPendingItem] = useState<BiolinkItem | null>(null);
  const [branchesOpen, setBranchesOpen] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);
  const [wifiOpen, setWifiOpen] = useState(false);
  const [whatsappDemoOpen, setWhatsappDemoOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const handleActionClick = (item: BiolinkItem) => {
    if (item.actionType === 'whatsapp-demo') {
      setWhatsappDemoOpen(true);
      return;
    }
    if (item.actionType === 'transfer') {
      setTransferOpen(true);
      return;
    }
    if (item.actionType === 'wifi') {
      setWifiOpen(true);
      return;
    }
    if (item.actionType === 'branches') {
      setBranchesOpen(true);
      return;
    }
    setPendingItem(item);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: BRAND.name,
          text: `${BRAND.name} — ${BRAND.tagline}`,
          url: shareUrl,
        });
        return;
      } catch {
        // Si el usuario cancela o no está disponible, se copia al portapapeles
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative min-h-svh w-full overflow-x-clip bg-[#0B0A09] text-[#F3EEE4]">
      {/* Imagen protagonista de carne premium bien visible detrás y debajo del logo en móvil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] overflow-hidden sm:h-[390px] lg:hidden"
      >
        <img
          src={BRAND.heroBackdropUrl}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[50%_58%] opacity-100 contrast-[1.06] saturate-[1.12]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#0B0A09]" />
      </div>

      <main className="relative mx-auto flex min-h-svh w-full max-w-6xl flex-col justify-center px-5 pb-10 pt-8 sm:px-8 lg:px-12 lg:py-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Columna de identidad y recetas (desktop izquierda) */}
          <section className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <h1 className="sr-only">{BRAND.name}</h1>

            {/* Escenario con logo transparente sin recuadro negro sobre la carne */}
            <div className="relative flex w-full flex-col items-center gap-4 pb-6 pt-1 lg:min-h-[260px] lg:flex-row lg:items-end lg:gap-6 lg:overflow-hidden lg:rounded-2xl lg:border lg:border-[#3A2E23] lg:px-7 lg:py-6">
              {/* Fondo fotográfico nítido y visible en desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden lg:block"
              >
                <img
                  src={BRAND.heroBackdropUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[58%_58%] opacity-100 contrast-[1.06] saturate-[1.12]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/75 via-black/15 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/50 via-transparent to-transparent" />
              </div>

              <div className="relative z-10 h-40 w-40 shrink-0 sm:h-44 sm:w-44">
                {logoFailed ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-center">
                    <Flame className="h-8 w-8 text-[#C9A05B]" strokeWidth={1.6} aria-hidden="true" />
                    <span className="font-display text-base font-semibold leading-tight text-[#E0BF82]">
                      {BRAND.name}
                    </span>
                  </div>
                ) : (
                  <img
                    src={BRAND.logoUrl}
                    alt={`Logo oficial de ${BRAND.name}`}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="h-full w-full object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.8)]"
                  />
                )}
              </div>

              <div className="relative z-10 min-w-0 rounded-xl bg-black/35 px-4 py-2.5 backdrop-blur-[2px] lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
                <p className="font-display text-balance text-[clamp(1.65rem,2.6vw,2.2rem)] font-semibold leading-tight text-[#FAF6EE] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                  {BRAND.tagline}
                </p>
              </div>
            </div>

            {/* Galería editorial de recetas (visible en desktop aquí, y debajo de botones en móvil) */}
            <div className="mt-7 hidden w-full lg:block">
              <div className="mb-3.5 flex items-baseline justify-between border-b border-[#221D18] pb-2">
                <h2 className="font-display text-[23px] font-medium tracking-[0.01em] text-[#EFE9DE]">
                  Recetas con nuestros cortes
                </h2>
                <span className="text-xs text-[#C9A05B]">Tocá cada corte para abrir</span>
              </div>
              <CutsGallery cuts={MEAT_CUTS} />
            </div>
          </section>

          {/* Columna de biolink (móvil centro, desktop derecha) */}
          <aside className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="rounded-2xl border border-[#26201A] bg-[#12100E]/95 p-5 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.95)] sm:p-6">
              <div className="mb-5 hidden items-baseline justify-between border-b border-[#221D18] pb-3.5 lg:flex">
                <h2 className="font-display text-[24px] font-semibold leading-none text-[#F3EEE4]">
                  Accesos directos
                </h2>
                <span className="text-xs text-[#9E9587]">Canales oficiales</span>
              </div>

              <nav aria-label="Accesos principales" className="flex flex-col gap-2.5">
                {BIOLINKS.map((item) => (
                  <BiolinkButton
                    key={item.id}
                    item={item}
                    onPendingClick={handleActionClick}
                  />
                ))}
              </nav>

              <div className="mt-5 flex items-center justify-center border-t border-[#221D18] pt-4">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-[13px] font-medium text-[#BFB6A7] transition-colors duration-150 hover:bg-[#1B1713] hover:text-[#E8CFA0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#4ADE80]" strokeWidth={1.9} aria-hidden="true" />
                      <span>Enlace copiado</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>Compartir página</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Galería compacta de recetas en móvil debajo de los botones para priorizar el biolink */}
            <section className="mt-8 lg:hidden">
              <div className="mb-3.5 flex items-baseline justify-between border-b border-[#221D18] pb-2">
                <h2 className="font-display text-[23px] font-medium text-[#EFE9DE]">
                  Recetas con nuestros cortes
                </h2>
                <span className="text-xs text-[#C9A05B]">Tocá para abrir</span>
              </div>
              <CutsGallery cuts={MEAT_CUTS} />
            </section>
          </aside>
        </div>

        <footer className="mt-10 flex flex-col items-center justify-center gap-1.5 border-t border-[#1E1A16] pt-6 text-center text-xs text-[#8D8476] sm:flex-row sm:justify-between">
          <span>© 2026</span>
          <span>{BRAND.tagline}</span>
        </footer>
      </main>

      <TransferModal
        open={transferOpen}
        alias={TRANSFER_ALIAS}
        onClose={() => setTransferOpen(false)}
      />
      <WifiModal
        open={wifiOpen}
        network={WIFI_INFO.network}
        password={WIFI_INFO.password}
        onClose={() => setWifiOpen(false)}
      />
      <BranchesModal
        open={branchesOpen}
        branches={BRANCHES}
        whatsappUrl={WHATSAPP_URL}
        onClose={() => setBranchesOpen(false)}
      />
      <WhatsAppDemoModal
        open={whatsappDemoOpen}
        whatsappUrl={WHATSAPP_URL}
        onClose={() => setWhatsappDemoOpen(false)}
      />
      <PendingLinkModal item={pendingItem} onClose={() => setPendingItem(null)} />
    </div>
  );
}
