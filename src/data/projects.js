import photoSpotIcon from '../assets/icons/photospot.webp';
import mtvIcon from '../assets/icons/mtv.webp';
import dscvrIcon from '../assets/icons/dscvr.webp';
import quoteIcon from '../assets/icons/quote.webp';
import visitCollegeIcon from '../assets/icons/visitcollege.webp';

/*
 * Screens for each app live in src/assets/shots as <app>_0, <app>_1, <app>_2:
 * the apps' own App Store / Google Play screenshots. `color` is each app's
 * brand colour, sampled from its icon and store art, and tints its section.
 * COC Admin is a private dashboard, so its screen is a drawn stand-in (SVG).
 */
const shot = import.meta.glob('../assets/shots/*.{webp,png,jpg,jpeg,svg}', {
  eager: true,
  import: 'default',
});
const shotsFor = (name) => {
  const all = Object.keys(shot)
    .filter((k) => k.includes(`/${name}_`))
    .sort();
  const raster = all.filter((k) => !k.endsWith('.svg'));
  return (raster.length ? raster : all).map((k) => shot[k]);
};

/* Featured work, in the order and wording of the resume. */
export const featured = [
  {
    title: 'PhotoSpot',
    category: 'Travel · AI',
    shots: shotsFor('photospot'),
    logo: photoSpotIcon,
    color: '#FCC000',
    tagline: 'AI-powered travel and photography discovery',
    description:
      'An AI-powered travel ecosystem built around an interactive world map of photography spots, with real-time geolocation and community-driven discovery. Its AI Trip Planner, built on the ChatGPT API, writes personalised itineraries with weather-based advice, clothing suggestions and transport details. Clustered map markers, photography events, in-app purchases, and Agoda and Amazon integrations round it out.',
    role: 'Lead developer & full-stack architect',
    tech: ['Flutter', 'Next.js', 'Node.js', 'Firebase', 'OpenAI API', 'Google Maps'],
    metric: '100% crash-free · Android, iOS, Web',
    playStore: 'https://play.google.com/store/apps/details?id=com.photospot.android',
    appStore: 'https://apps.apple.com/us/app/photospot-for-travel-photos/id6461773115',
    website: 'https://photospot.us/',
  },
  {
    title: 'MTV App',
    category: 'Lifestyle · Offline-first',
    shots: shotsFor('mtv'),
    logo: mtvIcon,
    color: '#8FBFA6',
    storeName: 'SELF: Self Esteem & Self Love',
    tagline: 'Offline-first lifestyle application',
    description:
      'A lifestyle app engineered offline-first, so every feature works without an internet connection and data synchronises seamlessly once the device is back online. Engaging animations, an intuitive interface, secure in-app purchases and deep linking make the experience feel premium end to end.',
    role: 'Lead developer',
    tech: ['Flutter', 'Local storage', 'In-app purchases', 'Deep linking'],
    metric: 'Android, iOS',
    playStore: 'https://play.google.com/store/apps/details?id=com.mytruevalue.self3',
    appStore: 'https://apps.apple.com/us/app/6470752647',
  },
  {
    title: 'Dscvr',
    category: 'Location · Real-time',
    shots: shotsFor('dscvr'),
    logo: dscvrIcon,
    color: '#7A1A86',
    storeName: 'The Discover App',
    tagline: 'Live location tracking and presence',
    description:
      'A real-time location app with live updates, geofencing, presence and movement notifications, and intelligent route guidance. Interactive maps with directions, background location services, daily scheduled notifications and smooth animations, all tuned to keep battery drain low.',
    role: 'Lead developer',
    tech: ['Flutter', 'Google Maps', 'Geofencing', 'Background location', 'Push notifications'],
    metric: 'Android, iOS',
    playStore: 'https://play.google.com/store/apps/details?id=com.snapsales.dscvr',
    appStore: 'https://apps.apple.com/us/app/1454377592',
  },
  {
    title: 'Quote App',
    category: 'Content · Wellbeing',
    shots: shotsFor('quote'),
    logo: quoteIcon,
    color: '#316EB6',
    storeName: 'Kabalarian Philosophy',
    tagline: 'Inspirational content platform',
    description:
      'A curated inspirational quotes platform with swipe-based navigation, light and dark themes, and customisable font styles for a personal reading experience. Quotes are available offline, can be saved, filtered and shared, and daily local notifications keep readers coming back.',
    role: 'Lead developer',
    tech: ['Flutter', 'Local database', 'Local notifications', 'Theming'],
    metric: 'Android, iOS',
    playStore: 'https://play.google.com/store/apps/details?id=com.kabalarian.app.android',
    appStore: 'https://apps.apple.com/us/app/6443553584',
  },
  {
    title: 'Visit College',
    category: 'Education · Reviews',
    shots: shotsFor('visitcollege'),
    logo: visitCollegeIcon,
    color: '#00A8B4',
    tagline: 'Campus review and evaluation platform',
    description:
      'A campus evaluation tool with a multi-level question system, so future students can make decisions based on real visits. Speech-to-text note taking, multiple image attachments and professionally formatted PDF reports, all behind a simple, friendly interface.',
    role: 'Lead developer',
    tech: ['Flutter', 'Speech-to-text', 'PDF generation', 'Image attachments'],
    metric: 'Android, iOS',
    playStore: 'https://play.google.com/store/apps/details?id=com.visitcollege.android',
    appStore: 'https://apps.apple.com/us/app/6480163259',
  },
  {
    title: 'COC Admin',
    category: 'Web · Admin dashboard',
    shots: [],
    color: '#F59E0B',
    wideShot: shotsFor('cocadmin')[0],
    tagline: 'Content moderation dashboard',
    description:
      'A Firebase-backed admin dashboard for moderating user-generated Clash of Clans base layouts through a Pending, Approved and Rejected workflow. Multi-level filtering, Town Hall and Builder Hall level management, repost tracking and real-time moderation.',
    role: 'Developer',
    tech: ['Flutter Web', 'Firebase', 'Cloud Firestore'],
    metric: 'Web',
    live: 'https://cocbases-eae12.web.app/login',
  },
];

/* Everything else shipped, named on the resume without detail. */
export const alsoBuilt = [
  'BookToBrain', 'HealthBookJournal', 'Questivio', 'HealthApp', 'Help4Panic', 'ListIT',
  'In-Yacht', 'FlipAMEME', 'CannyRow', 'Slumber', 'Sprout',
];

export const stats = [
  { value: 5, suffix: '+ yrs', label: 'Building with Flutter' },
  { value: 25, suffix: '+', label: 'Apps shipped across health, travel and lifestyle' },
  { value: 100, suffix: '%', label: 'Crash-free record on PhotoSpot' },
  { value: 3, suffix: '', label: 'Platforms from one codebase: Android, iOS, Web' },
];
