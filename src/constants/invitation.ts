export const ASSETS = {
  curtainPhoto: '/assets/aistudio/A3E99AD7-23EB-4B9D-B43E-4418536931A8_0e11e4f9.png',
  curtainReference: '/assets/aistudio/IMG_4190_fc2b5bdf.jpeg',
  heroCompositePortrait: '/assets/aistudio/B2F07A71-DBB9-42D0-B1A6-81D17DE187D2_9e5bb581.png',
  motherDaughterPortrait: '/assets/aistudio/86680bc9-47bd-49e8-bfb1-1e38a0f82369_4404b37d.jpeg',
  littleGirlFullBody: '/assets/aistudio/34A3BEAC-3750-465D-AA3C-FB544F2283F6_7e38ff99.png',
  silkFlower: '/assets/aistudio/BC2402F3-5236-4A18-93FF-8E29A40DE1E2_5bfa7b52.png',
  backgroundMusicMp3: '/assets/aistudio/__________________-___________62cba219.mp3',
} as const;

/**
 * Editable start time in 24-hour HH:MM format (visitor local time).
 * Change EVENT_TIME (e.g. '18:00') whenever an exact banquet hour is announced.
 */
export const EVENT_DATE = '2027-01-01';
export const EVENT_TIME = '00:00';

/**
 * Single editable WhatsApp configuration variable for direct RSVP confirmations.
 * Replace with the hosts' real WhatsApp phone number including country code (digits only, e.g. '77011234567').
 */
export const WHATSAPP_NUMBER = '77021552222';

export const EVENT_INFO = {
  dateNumeric: '01.01.2027',
  dateFormatted: '1 қаңтар 2027 жыл',
  hostSignature: 'Қуаныш иесі — Гүлжан бауырыңыз!',
  street: 'Улица Алмас кылыш, 6',
  city: 'Шымкент қаласы',
  twoGisUrl: 'https://2gis.kz/shymkent/geo/70030077035755891/69.637979,42.424724',
  twoGisLabel: '2GIS арқылы мекенжайды ашу',
} as const;

export const INVITATION_COPY = {
  heroHeadingLine1: 'БАЛАПАНЫМНЫҢ ТҰСАУЫ,',
  heroHeadingLine2: 'АНАСЫНЫҢ ЖАҢА БЕЛЕСІ',
  personalGreeting: 'Құрметтім!',
  personalBody:
    'Сізді өз шаңырағымызда өтетін қос қуанышымыздың куәсі болып, ақ дастарханымыздың қадірлі қонағы болуға шын жүректен шақырамыз.',
  mainMessageFirst:
    'Қырық жас — кемелдікке қадам басқан мерейлі белесім мен балапанымның алғашқы қадамы тоғысқан осы ерекше сәтте Сізді ортамыздан көргіміз келеді.',
  mainMessageFinal:
    'Қуанышымызға ортақтасып, ақ тілегіңізді арнауыңызды асыға күтеміз!',
  countdownStarted: 'Бүгін — біздің қуанышымыз!',
  rsvpHeading: 'Қуанышымызға келесіз бе?',
  rsvpSubtitle: 'Қатысуыңызды WhatsApp арқылы растауыңызды сұраймыз.',
  rsvpYes: 'Келемін ❤️',
  rsvpNo: 'Келе алмаймын',
  rsvpWhatsappYesMessage:
    'Сәлеметсіздер ме! Талғат пен Гүлжанның қос қуанышына қуана қатысатынымды растаймын. Шақырғандарыңызға рақмет!',
  rsvpWhatsappNoMessage:
    'Сәлеметсіздер ме! Өкінішке қарай, Талғат пен Гүлжанның қуанышына қатыса алмаймын. Қуаныштарыңыз құтты болсын!',
  finaleLine1: 'Құрметпен,',
  finaleSignature: 'Қуаныш иесі — Гүлжан бауырыңыз!',
} as const;
