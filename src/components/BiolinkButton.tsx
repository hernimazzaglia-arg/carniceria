import type { MouseEvent } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { INSTAGRAM_HANDLE, type BiolinkItem } from '../config/links';
import { ActionIcon, getIconBadgeClasses } from './ActionIcons';

interface BiolinkButtonProps {
  item: BiolinkItem;
  onPendingClick: (item: BiolinkItem) => void;
}

export function BiolinkButton({ item, onPendingClick }: BiolinkButtonProps) {
  const hasLink = Boolean(item.url.trim());
  const isFeatured = Boolean(item.featured);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (item.id !== 'instagram' || typeof navigator === 'undefined') {
      return;
    }

    const ua = navigator.userAgent;
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua);

    if (isAndroid) {
      event.preventDefault();
      const fallback = encodeURIComponent(item.url);
      window.location.href = `intent://www.instagram.com/${INSTAGRAM_HANDLE}/#Intent;package=com.instagram.android;scheme=https;S.browser_fallback_url=${fallback};end`;
      return;
    }

    if (isIOS) {
      event.preventDefault();
      let appOpened = false;

      const markOpened = () => {
        appOpened = true;
      };

      const cleanup = () => {
        window.clearTimeout(timer);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        window.removeEventListener('pagehide', markOpened);
      };

      const onVisibilityChange = () => {
        if (document.visibilityState === 'hidden') {
          markOpened();
          cleanup();
        }
      };

      document.addEventListener('visibilitychange', onVisibilityChange);
      window.addEventListener('pagehide', markOpened, { once: true });

      const timer = window.setTimeout(() => {
        cleanup();
        if (!appOpened && document.visibilityState === 'visible') {
          window.location.href = item.url;
        }
      }, 700);

      window.location.href = `instagram://user?username=${INSTAGRAM_HANDLE}`;
    }
  };

  const surfaceClasses = isFeatured
    ? 'bg-[#16130F] border-[#C9A05B]/45 hover:bg-[#1D1812] hover:border-[#E0BF82]/75'
    : 'bg-[#13110F] border-[#26201A] hover:bg-[#1A1612] hover:border-[#C9A05B]/40';

  const innerContent = (
    <>
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${getIconBadgeClasses(item.id)}`}
      >
        <ActionIcon id={item.id} className="h-[21px] w-[21px]" />
      </span>

      <span className="min-w-0 flex-1 text-left">
        <span
          className={`block truncate text-[15px] font-semibold tracking-[0.01em] transition-colors duration-200 ${
            isFeatured
              ? 'text-[#F6F1E7] group-hover:text-[#FFFBF2]'
              : 'text-[#F3EEE4] group-hover:text-[#FAF5EC]'
          }`}
        >
          {item.label}
        </span>
        {item.description ? (
          <span className="block truncate text-[13px] text-[#B3AA9C] transition-colors duration-200 group-hover:text-[#C8BFAF]">
            {item.description}
          </span>
        ) : null}
      </span>

      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 ${
          isFeatured
            ? 'text-[#D8B474] group-hover:text-[#F0D194]'
            : 'text-[#8F8678] group-hover:text-[#C9A05B]'
        }`}
      >
        {hasLink ? (
          <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <ChevronRight className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
        )}
      </span>
    </>
  );

  const sharedClasses = `group flex min-h-[62px] w-full items-center gap-4 rounded-xl border px-4 py-2.5 transition-[background-color,border-color,transform] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A05B] ${surfaceClasses}`;

  if (hasLink) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleLinkClick}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onPendingClick(item)}
      className={`${sharedClasses} cursor-pointer`}
    >
      {innerContent}
    </button>
  );
}
