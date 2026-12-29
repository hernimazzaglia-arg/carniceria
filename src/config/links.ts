import logoElClub from '../assets/images/logo_el_club.png';
import colitaCuadrilImg from '../assets/images/receta_colita_cuadril_1798511170376.jpg';
import cuadrilOvaladoImg from '../assets/images/receta_cuadril_ovalado_1798517581143.jpg';
import tomahawkFinoImg from '../assets/images/receta_tomahawk_fino_1798517581239.jpg';

export type BiolinkId =
  | 'whatsapp'
  | 'transfer'
  | 'combo'
  | 'wifi'
  | 'instagram'
  | 'price-list'
  | 'points'
  | 'branches'
  | 'vip-club'
  | 'review';

export interface BiolinkItem {
  id: BiolinkId;
  label: string;
  description?: string;
  url: string;
  featured?: boolean;
  actionType?:
    | 'link'
    | 'whatsapp-demo'
    | 'transfer'
    | 'wifi'
    | 'branches'
    | 'modal';
  modalTitle?: string;
  modalMessage?: string;
}

export interface BranchLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  mapsUrl: string;
}

export interface MeatCutShowcase {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  recipeUrl: string;
  alt: string;
  aspect: 'wide' | 'standard';
}

export const TRANSFER_ALIAS = 'feriadecarnes.mp';

export const WHATSAPP_URL = 'https://wa.me/541157581922';

export const INSTAGRAM_HANDLE = 'ElClubDeLaCarne_lp';

export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

export const WIFI_INFO = {
  network: 'feriadecarne',
  password: 'feria2026',
} as const;

export const BRAND = {
  name: 'El Club de la Carne',
  tagline: 'Los mejores cortes, siempre',
  logoUrl: logoElClub,
  heroBackdropUrl: colitaCuadrilImg,
} as const;

export const BRANCHES: BranchLocation[] = [
  {
    id: 'segurola',
    name: 'Sucursal Segurola',
    address: 'Segurola 1877',
    city: 'Buenos Aires, CABA',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Segurola+1877,+Buenos+Aires,+CABA,+Argentina',
  },
  {
    id: 'rivadavia',
    name: 'Sucursal Rivadavia',
    address: 'Rivadavia 5765',
    city: 'Buenos Aires, CABA',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rivadavia+5765,+Buenos+Aires,+CABA,+Argentina',
  },
  {
    id: 'ciudad-de-la-paz',
    name: 'Sucursal Ciudad de la Paz',
    address: 'Ciudad de la Paz 2359',
    city: 'Buenos Aires, CABA',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Ciudad+de+la+Paz+2359,+Buenos+Aires,+CABA,+Argentina',
  },
];

export const BIOLINKS: BiolinkItem[] = [
  {
    id: 'transfer',
    label: 'Abonar por transferencia',
    url: '',
    actionType: 'transfer',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    url: '',
    featured: true,
    actionType: 'whatsapp-demo',
  },
  {
    id: 'combo',
    label: 'Combo oferta',
    url: 'https://drive.google.com/file/d/1f74j6_oMzC1ZdRNdRwL5Y7GUOB8OmFqd/view?usp=sharing',
    actionType: 'link',
  },
  {
    id: 'price-list',
    label: 'Lista de precios',
    url: 'https://drive.google.com/file/d/1Jy7t_o6rYlszeh9X4JyJvQUH8rweEMC0/view?usp=sharing',
    actionType: 'link',
  },
  {
    id: 'points',
    label: 'Sumá puntos con tus compras',
    url: '',
    actionType: 'modal',
    modalTitle: 'Sumá puntos con tus compras',
    modalMessage: 'Próximamente',
  },
  {
    id: 'vip-club',
    label: 'Club de clientes VIP',
    url: '',
    actionType: 'modal',
    modalTitle: 'Club de clientes VIP',
    modalMessage:
      'Sumate a nuestra comunidad exclusiva con ofertas imposibles todas las semanas.',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: INSTAGRAM_URL,
    actionType: 'link',
  },
  {
    id: 'review',
    label: 'Dejanos tu opinión',
    url: 'https://www.google.com/search?gs_ssp=eJwFwTEOgCAMAMC4mrg6szhbqFDgCf4CCjEkjSbowPO9m5f92rVmSzIIA0xxgxFsZk4EtmCu2pUIo3g0YLLzmqw7PJ4rp343rr0lVUVxer8m8vxIOhbt&q=carniceria+el+castillo&rlz=1C5CHFA_enAR1174AR1174&oq=carniceria+el+&gs_lcrp=EgZjaHJvbWUqFQgBEC4YQxivARjHARiABBiKBRiOBTIPCAAQABhDGOMCGIAEGIoFMhUIARAuGEMYrwEYxwEYgAQYigUYjgUyBggCEEUYOTIQCAMQLhivARjHARiABBiOBTIQCAQQLhivARjHARiABBiOBTIQCAUQLhivARjHARiABBiOBTIGCAYQRRg9MgYIBxBFGDzSAQkxMjA1NmowajeoAgCwAgA&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x95bcca705d3be16d:0xd83202b681756483,3,,,,',
    actionType: 'link',
  },
  {
    id: 'branches',
    label: 'Sucursales',
    url: '',
    actionType: 'branches',
  },
  {
    id: 'wifi',
    label: 'WiFi',
    url: '',
    actionType: 'wifi',
  },
];

export const MEAT_CUTS: MeatCutShowcase[] = [
  {
    id: 'colita-cuadril',
    title: 'Receta: Colita de cuadril',
    subtitle: 'Ver receta paso a paso',
    imageUrl: colitaCuadrilImg,
    recipeUrl:
      'https://drive.google.com/file/d/1Lc065S7LACMmywcx__lpByChVcudhZaO/view?usp=sharing',
    alt: 'Colita de cuadril magra de color rojo intenso sobre piedra oscura con romero y ajo',
    aspect: 'wide',
  },
  {
    id: 'cuadril',
    title: 'Receta: Cuadril',
    subtitle: 'Ver receta',
    imageUrl: cuadrilOvaladoImg,
    recipeUrl:
      'https://drive.google.com/file/d/1yk3F66Ows1X0Sw2DMPtZKcRL_DE301yq/view?usp=sharing',
    alt: 'Bifes de cuadril ovalados y magros de color rojo rubí sobre piedra basalto negra',
    aspect: 'standard',
  },
  {
    id: 'tomahawk',
    title: 'Receta: Tomahawk',
    subtitle: 'Ver receta',
    imageUrl: tomahawkFinoImg,
    recipeUrl:
      'https://drive.google.com/file/d/1i9SaJg_XDaQPQPfmhUolzJbW2s9TtS5c/view?usp=sharing',
    alt: 'Corte tomahawk de grosor medio-fino con hueso sellado y centro rojo intenso sobre tabla oscura',
    aspect: 'standard',
  },
];
