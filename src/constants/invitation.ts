export const ASSETS = {
  curtainPhoto: '/assets/aistudio/A3E99AD7-23EB-4B9D-B43E-4418536931A8_0e11e4f9.webp',
  curtainReference: '/assets/aistudio/IMG_4190_fc2b5bdf.webp',
  heroCompositePortrait: '/assets/aistudio/image_275570bf.png',
  silkFlower: '/assets/aistudio/pink_flower_cutout.webp',
  hummingbirdBody: '/assets/aistudio/hummingbird_body.webp',
  hummingbirdWingNear: '/assets/aistudio/hummingbird_wing_near.webp',
  hummingbirdWingFar: '/assets/aistudio/hummingbird_wing_far.webp',
  backgroundMusic: '/assets/aistudio/orda-sen-slu_b7ef27a4.mp3',
} as const;

/** Exact start offset in seconds (00:21) for the invitation background music. */
export const MUSIC_START_TIME_SEC = 21;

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
  street: 'Улица Алмас кылыш, 6',
  city: 'Шымкент қаласы',
  twoGisUrl: 'https://2gis.kz/shymkent/geo/70030077035755891/69.637979,42.424724',
  twoGisLabel: '2GIS арқылы мекенжайды ашу',
} as const;

export const INVITATION_COPY = {
  mainTitle: 'ГҮЛЖАН 40 ЖАС',
  personalGreeting: 'Құрметті қонағым!',
  personalBody:
    'Сізді өмірімнің жарқын белесі — 40 жас мерейтойыма арналған салтанатты ақ дастарханымның қадірлі қонағы болуға шын жүректен шақырамын.',
  mainMessageFirst:
    'Жиырма жас – арман қуған шақ болса, отыз жас – өмірді құру кезеңі. Ал қырық жас – жүректің не үшін өмір сүріп жатқанын тереңірек түсінетін кезең.',
  mainMessageFinal:
    'Қуанышыма ортақтасып, ақ тілегіңізді арнауыңызды асыға күтемін!',
  countdownStarted: 'Бүгін — Гүлжанның 40 жас мерейтойы!',
  rsvpHeading: 'Мерейтойға келесіз бе?',
  rsvpConfirmationText:
    'Ассаламу алейкум! Гүлжан бауырымның ақ дастарханына қуана баратынымды растаймын. Шақырғаныңызға рахмет💐',
  rsvpConfirmButton: 'Келемін 💐',
  rsvpDeclineButton: 'Келе алмаймын',
  rsvpDeclineMessage:
    'Ассаламу алейкум! Өкінішке орай, Гүлжан бауырымның 40 жас мерейтойына қатыса алмаймын. Мерейтойыңыз құтты болсын, ақ тілекпен! 💐',
  rsvpThankYouMessage:
    'Расталғаныңызға рақмет! Ақ дастарханымызда жүздескенше! 🤍',
  rsvpDeclineThankYouMessage:
    'Жауабыңызға рақмет! Ізгі тілегіңіз бен жылы лебізіңізге алғыс білдіреміз! 🤍',
  finaleLine1: 'Құрметпен,',
  finaleSignature: 'Қуаныш иесі — Гүлжан бауырыңыз!',
} as const;
