export type CelebrationThemeId =
  | 'mehendi'
  | 'haldi'
  | 'vivah'
  | 'reception'
  | 'sangeet'
  | 'lotus';

export interface CelebrationEvent {
  id: string;
  enabled: boolean;
  badge: string;
  subtitle?: string;
  title: string;
  coupleNames?: string;
  message: string;
  quote?: string;
  date: string;
  day: string;
  time: string;
  isoStart: string;
  isoEnd: string;
  venueName: string;
  venueAddress: string[];
  hostedBy?: string;
  mapUrl: string;
  showDirections: boolean;
  showCalendar: boolean;
  theme: CelebrationThemeId;
  imageUrl?: string;
}

export interface MemoryItem {
  id: string;
  label: string;
  caption: string;
  imageUrl: string;
}

export interface InvitationConfig {
  // Global settings
  autoScrollVideoMode: boolean;
  showCurtainOpening: boolean;

  // Section 01 - Opening
  section01_opening: {
    enabled: boolean;
    invocation: string;
    hostFamily: string;
    inviteLine: string;
    subInviteLine: string;
    brideFullName: string;
    groomFullName: string;
    showShortLine: boolean;
    shortLine: string;
    heroImageUrl: string;
  };

  // Section 02 - Ganesh Vandana
  section02_ganesh: {
    enabled: boolean;
    mantraDevanagari: string;
    shlokaDevanagari: string;
    heading: string;
    message: string;
  };

  // Section 03 - Bride Introduction
  section03_bride: {
    enabled: boolean;
    tag: string;
    firstName: string;
    lastName: string;
    parentsLabel: string;
    parentsNames: string;
    hostedByLabel: string;
    hostedByFamily: string;
    imageUrl: string;
  };

  // Section 04 - Groom Introduction
  section04_groom: {
    enabled: boolean;
    tag: string;
    firstName: string;
    lastName: string;
    parentsLabel: string;
    parentsNames: string;
    imageUrl: string;
  };

  // Section 05 - Couple Introduction
  section05_couple: {
    enabled: boolean;
    topTag: string;
    brideShortName: string;
    groomShortName: string;
    bottomTag: string;
    quote: string;
    imageUrl: string;
  };

  // Section 06 - Save The Date
  section06_savethedate: {
    enabled: boolean;
    title: string;
    dateText: string;
    dayText: string;
    coupleTitle: string;
    message: string;
    showCountdown: boolean;
    targetIsoDate: string;
    imageUrl: string;
  };

  // Celebrations (Sections 07, 08, 10, 11 + user-added sections)
  celebrationsEnabled: boolean;
  celebrations: CelebrationEvent[];

  // Section 13 - Our Memories
  section13_memories: {
    enabled: boolean;
    title: string;
    quote: string;
    showSlideshow: boolean;
    memories: MemoryItem[];
  };

  // Section 14 - Family Blessings
  section14_blessings: {
    enabled: boolean;
    title: string;
    familyName: string;
    message: string;
    showFamilyMembers: boolean;
    familyMembers: string[];
  };

  // Section 15 - Venue / Directions
  section15_venue: {
    enabled: boolean;
    title: string;
    venueName: string;
    venueAddress: string[];
    mapUrl: string;
    showQrCode: boolean;
  };

  // Section 17 - Hashtag
  section17_hashtag: {
    enabled: boolean;
    title: string;
    hashtag: string;
    subtext: string;
  };

  // Section 18 - Closing
  section18_closing: {
    enabled: boolean;
    heading: string;
    line1: string;
    line2: string;
    signoff: string;
    brideName: string;
    groomName: string;
    familyName: string;
    footerIcons: string;
    imageUrl: string;
  };
}

export const DEFAULT_INVITATION_CONFIG: InvitationConfig = {
  autoScrollVideoMode: false,
  showCurtainOpening: true,

  section01_opening: {
    enabled: true,
    invocation: '॥ ॐ श्री गणेशाय नमः ॥',
    hostFamily: 'Bijwe Family',
    inviteLine: 'request the pleasure of your gracious presence',
    subInviteLine: 'at the wedding celebrations of',
    brideFullName: 'AAKANKSHA SUDHIRRAO BIJWE',
    groomFullName: 'AKSHAY VIJAYRAO SAWALAKHE',
    showShortLine: true,
    shortLine: '"Two hearts, one beautiful beginning..."',
    heroImageUrl: '/photos/couple-chhatri-petals.jpg',
  },

  section02_ganesh: {
    enabled: true,
    mantraDevanagari: 'श्री गणेशाय नमः',
    shlokaDevanagari: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
    heading: 'With the blessings of Lord Ganesha',
    message: 'we begin this beautiful journey of love,\ntogetherness and new beginnings.',
  },

  section03_bride: {
    enabled: true,
    tag: 'THE BRIDE',
    firstName: 'AAKANKSHA',
    lastName: 'SUDHIRRAO BIJWE',
    parentsLabel: 'Daughter of',
    parentsNames: 'Mr. Sudhir Bijwe & Mrs. Arti Bijwe',
    hostedByLabel: 'Hosted with love by',
    hostedByFamily: 'Bijwe Family',
    imageUrl: '/photos/IMG_0411.JPG',
  },

  section04_groom: {
    enabled: true,
    tag: 'THE GROOM',
    firstName: 'AKSHAY',
    lastName: 'VIJAYRAO SAWALAKHE',
    parentsLabel: 'Son of',
    parentsNames: 'Vijay Sawalakhe & Archana Sawalakhe',
    imageUrl: '/photos/groom-portrait-royal-kurta.jpg',
  },

  section05_couple: {
    enabled: true,
    topTag: 'TWO HEARTS',
    brideShortName: 'AAKANKSHA',
    groomShortName: 'AKSHAY',
    bottomTag: 'ONE BEAUTIFUL JOURNEY',
    quote: '"Together is a beautiful place to be."',
    imageUrl: '/photos/couple-arch-gaze.jpg',
  },

  section06_savethedate: {
    enabled: true,
    title: 'SAVE THE DATE',
    dateText: '04 December 2026',
    dayText: 'Friday',
    coupleTitle: 'AAKANKSHA & AKSHAY',
    message: 'We invite you to celebrate with us\nas we begin our forever.',
    showCountdown: true,
    targetIsoDate: '2026-12-04T09:30:00+05:30',
    imageUrl: '/photos/couple-save-the-date.jpg',
  },

  celebrationsEnabled: true,
  celebrations: [
    {
      id: 'section-07-mehendi',
      enabled: true,
      badge: 'EVENT 01',
      title: 'MEHENDI',
      message: "Let's come together to add colours to her life.",
      date: '02 DECEMBER 2026',
      day: 'WEDNESDAY',
      time: '05:00 PM – 08:00 PM',
      isoStart: '20261202T170000',
      isoEnd: '20261202T200000',
      venueName: 'Krushnai Complex',
      venueAddress: [
        'Dande Plot, Behind Bonde Hospital',
        'Rajapeth, Amravati',
      ],
      hostedBy: 'Bijwe Family',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Krushnai+Complex+Dande+Plot+Behind+Bonde+Hospital+Rajapeth+Amravati',
      showDirections: true,
      showCalendar: true,
      theme: 'mehendi',
      imageUrl: '/photos/bride-mehendi-green-saree.jpg',
    },
    {
      id: 'section-08-haldi',
      enabled: true,
      badge: 'EVENT 02',
      title: 'HALDI',
      message: "Let's celebrate Haldi ceremony together.",
      date: '03 DECEMBER 2026',
      day: 'THURSDAY',
      time: '10:00 AM – 02:00 PM',
      isoStart: '20261203T100000',
      isoEnd: '20261203T140000',
      venueName: 'Krushnai Complex',
      venueAddress: [
        'Dande Plot, Behind Bonde Hospital',
        'Rajapeth, Amravati',
      ],
      hostedBy: 'Bijwe Family',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Krushnai+Complex+Dande+Plot+Behind+Bonde+Hospital+Rajapeth+Amravati',
      showDirections: true,
      showCalendar: true,
      theme: 'haldi',
      imageUrl: '/photos/bride-haldi-yellow-saree.jpg',
    },
    {
      id: 'section-10-wedding',
      enabled: true,
      badge: 'THE WEDDING CEREMONY',
      subtitle: 'WEDDING / VIVAH',
      title: 'SHUBH VIVAH',
      coupleNames: 'AAKANKSHA & AKSHAY',
      message: 'We cordially invite you to grace the auspicious wedding ceremony.',
      quote: '"Two souls, one destiny,\none beautiful beginning."',
      date: '04 December 2026',
      day: 'Friday',
      time: '9.30 AM Onwards',
      isoStart: '20261204T093000',
      isoEnd: '20261204T143000',
      venueName: 'Telai Celebrations Hall',
      venueAddress: [
        'Shegaon - Rahatgaon Rd,',
        'near Deshmukh Lawn,',
        'Arjun Nagar, Amravati,',
        'Maharashtra 444604',
      ],
      hostedBy: 'Bijwe Family',
      mapUrl: 'https://maps.app.goo.gl/YxCam8rYtjy2vFhr6?g_st=ac',
      showDirections: true,
      showCalendar: true,
      theme: 'vivah',
      imageUrl: '/photos/couple-vivah-payal.jpg',
    },
    {
      id: 'section-11-reception',
      enabled: true,
      badge: 'THE RECEPTION',
      subtitle: 'RECEPTION',
      title: 'GRAND RECEPTION',
      message: 'Join us as we celebrate\nthe beginning of their beautiful journey together.',
      date: '05 December 2026',
      day: 'Saturday',
      time: '7 pm',
      isoStart: '20261205T190000',
      isoEnd: '20261205T230000',
      venueName: 'Dhairyashil Kakde Lawn,',
      venueAddress: [
        'Ashti, Maharashtra 442202',
      ],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Dhairyashil+Kakde+Lawn+Ashti+Maharashtra+442202',
      showDirections: true,
      showCalendar: true,
      theme: 'reception',
      imageUrl: '/photos/couple-reception-gown.jpg',
    },
  ],

  section13_memories: {
    enabled: true,
    title: 'MEMORIES TO TREASURE',
    quote: '"Every smile, every laugh,\nevery stolen glance — captured forever."',
    showSlideshow: true,
    memories: [
      {
        id: 'memory-01',
        label: 'MOMENT 01',
        caption: 'Shower of Petals — Royal Heritage Chhatri',
        imageUrl: '/photos/couple-chhatri-petals.jpg',
      },
      {
        id: 'memory-02',
        label: 'MOMENT 02',
        caption: 'A Promise of Devotion — The Silver Payal Moment',
        imageUrl: '/photos/couple-vivah-payal.jpg',
      },
      {
        id: 'memory-03',
        label: 'MOMENT 03',
        caption: 'Stolen Glances Under the Stone Arch',
        imageUrl: '/photos/couple-arch-gaze.jpg',
      },
      {
        id: 'memory-04',
        label: 'MOMENT 04',
        caption: 'Winds of Forever — Royal Evening Elegance',
        imageUrl: '/photos/couple-reception-gown.jpg',
      },
      {
        id: 'memory-05',
        label: 'MOMENT 05',
        caption: 'Serenity by the Lake — Two Hearts, One Soul',
        imageUrl: '/photos/couple-lake-mandap.jpg',
      },
      {
        id: 'memory-06',
        label: 'MOMENT 06',
        caption: 'Rose Petals & Joyful Laughter',
        imageUrl: '/photos/couple-petal-shower.jpg',
      },
      {
        id: 'memory-07',
        label: 'MOMENT 07',
        caption: 'Starlit Drive — Together into Forever',
        imageUrl: '/photos/couple-night-redtree.jpg',
      },
      {
        id: 'memory-08',
        label: 'MOMENT 08',
        caption: 'Grace & Radiance — Aakanksha',
        imageUrl: '/photos/bride-full-standing.jpg',
      },
    ],
  },

  section14_blessings: {
    enabled: true,
    title: 'WITH THE BLESSINGS OF OUR FAMILIES',
    familyName: 'Bijwe Family',
    message: 'invite you to join us in celebrating\nthis beautiful beginning.',
    showFamilyMembers: true,
    familyMembers: [
      'Mr. Sudhirrao Bijwe & Mrs. Arti Bijwe',
      'All Relatives & Friends of Bijwe Family',
      'Sawalakhe Family & Friends',
    ],
  },

  section15_venue: {
    enabled: true,
    title: 'JOIN US AT',
    venueName: 'Telai Celebrations Hall',
    venueAddress: [
      'Shegaon - Rahatgaon Rd,',
      'near Deshmukh Lawn,',
      'Arjun Nagar, Amravati,',
      'Maharashtra 444604',
    ],
    mapUrl: 'https://maps.app.goo.gl/YxCam8rYtjy2vFhr6?g_st=ac',
    showQrCode: true,
  },

  section17_hashtag: {
    enabled: true,
    title: 'OUR WEDDING HASHTAG',
    hashtag: '#AakankshaWedsAkshay',
    subtext: 'Tag your reels, stories & candid moments with our royal wedding hashtag!',
  },

  section18_closing: {
    enabled: true,
    heading: 'YOUR PRESENCE',
    line1: 'is the greatest blessing\nwe could ask for.',
    line2: "We can't wait to celebrate\nthis beautiful beginning with you.",
    signoff: 'WITH LOVE,',
    brideName: 'AAKANKSHA',
    groomName: 'AKSHAY',
    familyName: 'Bijwe Family',
    footerIcons: '॥ शुभ विवाह ॥',
    imageUrl: '/photos/couple-petal-shower.jpg',
  },
};
