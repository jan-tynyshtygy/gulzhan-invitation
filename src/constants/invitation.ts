export const ASSETS = {
  curtainPhoto: '/assets/aistudio/A3E99AD7-23EB-4B9D-B43E-4418536931A8_0e11e4f9.webp',
  curtainReference: '/assets/aistudio/IMG_4190_fc2b5bdf.webp',
  heroCompositePortrait: '/assets/aistudio/image_275570bf.png',
  silkFlower: '/assets/aistudio/pink_flower_cutout.webp',
  hummingbirdBody: '/assets/aistudio/hummingbird_body.webp',
  hummingbirdWingNear: '/assets/aistudio/hummingbird_wing_near.webp',
  hummingbirdWingFar: '/assets/aistudio/hummingbird_wing_far.webp',
} as const;

export const IMAGE_DIMENSIONS = {
  curtainPhoto: { width: 850, height: 1850 },
  heroCompositePortrait: { width: 803, height: 1186 },
  silkFlower: { width: 512, height: 512 },
  hummingbird: { width: 384, height: 576 },
  curtainReference: { width: 720, height: 1280 },
} as const;

/**
 * Editable start time in 24-hour HH:MM format (visitor local time).
 * Change EVENT_TIME (e.g. '18:00') whenever an exact banquet hour is announced.
 */
export const EVENT_DATE = '2027-01-01';
export const EVENT_TIME = '14:00';

/**
 * Single editable WhatsApp configuration variable for direct RSVP confirmations.
 * Replace with the host's real WhatsApp phone number including country code (digits only, e.g. '77011234567').
 */
export const WHATSAPP_NUMBER = '77021552222';

export const EVENT_INFO = {
  dateNumeric: '01.01.2027',
  time: EVENT_TIME,
  dateFormatted: '1 қаңтар 2027 жыл',
  hostSignature: 'Қуаныш иесі — Гүлжан бауырыңыз!',
  street: 'Улица Алмас кылыш, 6',
  city: 'Шымкент қаласы',
  twoGisUrl: 'https://2gis.kz/shymkent/geo/70030077035755891/69.637979,42.424724',
  twoGisLabel: '2GIS арқылы мекенжайды ашу',
} as const;

export const INVITATION_COPY = {
  mainTitle: 'ГҮЛЖАННЫҢ 40 ЖАС МЕРЕЙЛІ БЕЛЕСІ',
  curtainTitleLine1: 'ГҮЛЖАН',
  curtainTitleLine2: '40 ЖАС МЕРЕЙТОЙЫ',
  heroHeadingLine1: 'ГҮЛЖАННЫҢ 40 ЖАС',
  heroHeadingLine2: 'МЕРЕЙЛІ БЕЛЕСІ',
  personalGreeting: 'Құрметті қонағым!',
  personalBody:
    'Сізді өмірімнің жарқын белесі — 40 жас мерейтойыма арналған салтанатты ақ дастарханымның қадірлі қонағы болуға шын жүректен шақырамын.',
  mainMessageFirst:
    'Қырық жас — кемелдікке қадам басқан, жүрекке шуақ пен береке сыйлаған мерейлі белесім. Осы ерекше кеште Сізді жанымнан көріп, қуанышыммен бөліскім келеді.',
  mainMessageFinal:
    'Қуанышыма ортақтасып, ақ тілегіңізді арнауыңызды асыға күтемін!',
  countdownStarted: 'Бүгін — Гүлжанның 40 жас мерейтойы!',
  rsvpHeading: 'Мерейтойыма келесіз бе?',
  rsvpSubtitle: 'Қатысуыңызды WhatsApp арқылы растауыңызды сұраймын.',
  rsvpYes: 'Келемін ❤️',
  rsvpNo: 'Келе алмаймын',
  rsvpWhatsappYesMessage:
    'Сәлеметсіз бе! Гүлжанның 40 жас мерейтойына қуана қатысатынымды растаймын. Шақырғаныңызға рақмет!',
  rsvpWhatsappNoMessage:
    'Сәлеметсіз бе! Өкінішке қарай, Гүлжанның 40 жас мерейтойына қатыса алмаймын. Мерейтойыңыз құтты болсын!',
  finaleLine1: 'Құрметпен,',
  finaleSignature: 'Қуаныш иесі — Гүлжан бауырыңыз!',
} as const;
