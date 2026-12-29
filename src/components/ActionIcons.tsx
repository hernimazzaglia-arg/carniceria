import { Crown, FileText, Gift, Landmark, MapPin, Star, Tag, Wifi } from 'lucide-react';
import type { BiolinkId } from '../config/links';

interface ActionIconProps {
  id: BiolinkId;
  className?: string;
}

export function ActionIcon({ id, className = 'h-5 w-5' }: ActionIconProps) {
  switch (id) {
    case 'whatsapp':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={className}
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
      );
    case 'transfer':
      return <Landmark strokeWidth={1.75} aria-hidden="true" className={className} />;
    case 'combo':
      return <Tag strokeWidth={1.75} aria-hidden="true" className={className} />;
    case 'wifi':
      return <Wifi strokeWidth={1.75} aria-hidden="true" className={className} />;
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
          <circle cx="12" cy="12" r="4.1" />
          <circle cx="17.35" cy="6.65" r="0.85" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'price-list':
      return <FileText strokeWidth={1.75} aria-hidden="true" className={className} />;
    case 'points':
      return <Gift strokeWidth={1.75} aria-hidden="true" className={className} />;
    case 'branches':
      return <MapPin strokeWidth={1.75} aria-hidden="true" className={className} />;
    case 'vip-club':
      return <Crown strokeWidth={1.75} aria-hidden="true" className={className} />;
    case 'review':
      return <Star strokeWidth={1.75} aria-hidden="true" className={className} />;
  }
}

export function getIconBadgeClasses(id: BiolinkId): string {
  switch (id) {
    case 'whatsapp':
      return 'bg-[#15281C] text-[#4ADE80] border-[#244630] group-hover:bg-[#1B3424] group-hover:border-[#346846]';
    case 'transfer':
      return 'bg-[#132129] text-[#7DD3FC] border-[#223C4A] group-hover:bg-[#182B36] group-hover:border-[#31586C]';
    case 'combo':
      return 'bg-[#281511] text-[#FB923C] border-[#542B1E] group-hover:bg-[#331B16] group-hover:border-[#733B29]';
    case 'wifi':
      return 'bg-[#161B2A] text-[#93C5FD] border-[#273452] group-hover:bg-[#1C2336] group-hover:border-[#384C78]';
    case 'instagram':
      return 'bg-[#25161B] text-[#F08FA8] border-[#42232D] group-hover:bg-[#2F1B22] group-hover:border-[#5D303E]';
    case 'price-list':
      return 'bg-[#1B1712] text-[#D8B474] border-[#332A1F] group-hover:bg-[#241E17] group-hover:border-[#4D3E2C]';
    case 'points':
      return 'bg-[#241B10] text-[#F0C46B] border-[#4E3A1F] group-hover:bg-[#2E2214] group-hover:border-[#74562C]';
    case 'branches':
      return 'bg-[#261412] text-[#F28477] border-[#4D2621] group-hover:bg-[#311917] group-hover:border-[#703730]';
    case 'vip-club':
      return 'bg-[#211A0E] text-[#E6C27A] border-[#4A391E] group-hover:bg-[#2B2212] group-hover:border-[#70552C]';
    case 'review':
      return 'bg-[#1E1614] text-[#DF9F6C] border-[#3C2B22] group-hover:bg-[#281D18] group-hover:border-[#593F31]';
  }
}
