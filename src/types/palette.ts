export type InvitationColorMode = 'classic' | 'beige';

export type PopoutColorId =
  | 'olive'
  | 'wine'
  | 'burnt-orange'
  | 'forest'
  | 'navy'
  | 'dusty-rose'
  | 'mustard';

export interface PopoutPalette {
  id: PopoutColorId;
  name: string;
  tagline: string;
  main: string;
  dark: string;
  vivid: string;
  soft: string;
  rgb: string;
}

export const POPOUT_PALETTES: PopoutPalette[] = [
  {
    id: 'olive',
    name: 'Olive Green',
    tagline: 'Earthy, classy and premium',
    main: '#4A5D23',
    dark: '#2E3B14',
    vivid: '#657E32',
    soft: '#EEF2E6',
    rgb: '74, 93, 35',
  },
  {
    id: 'wine',
    name: 'Wine / Burgundy',
    tagline: 'Rich, bold and elegant',
    main: '#72182C',
    dark: '#4A0D1B',
    vivid: '#98233D',
    soft: '#F6E8EB',
    rgb: '114, 24, 44',
  },
  {
    id: 'burnt-orange',
    name: 'Burnt Orange',
    tagline: 'Warm and vibrant',
    main: '#C04E14',
    dark: '#873307',
    vivid: '#E06526',
    soft: '#FCEEE6',
    rgb: '192, 78, 20',
  },
  {
    id: 'forest',
    name: 'Deep Forest Green',
    tagline: 'Sophisticated and luxurious',
    main: '#164230',
    dark: '#0B261B',
    vivid: '#24664B',
    soft: '#E6F0EC',
    rgb: '22, 66, 48',
  },
  {
    id: 'navy',
    name: 'Navy Blue',
    tagline: 'Sharp and timeless',
    main: '#182B49',
    dark: '#0D182B',
    vivid: '#284675',
    soft: '#E6ECF4',
    rgb: '24, 43, 73',
  },
  {
    id: 'dusty-rose',
    name: 'Dusty Rose',
    tagline: 'Soft but noticeable',
    main: '#9E475B',
    dark: '#6B2B3A',
    vivid: '#BC5E74',
    soft: '#F8EAEE',
    rgb: '158, 71, 91',
  },
  {
    id: 'mustard',
    name: 'Mustard Gold',
    tagline: 'Warm and eye-catching',
    main: '#AD7A06',
    dark: '#755000',
    vivid: '#CE9412',
    soft: '#FBF2DE',
    rgb: '173, 122, 6',
  },
];
