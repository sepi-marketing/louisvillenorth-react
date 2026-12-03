// Every URL of the live site keeps its path. Titles and meta descriptions are the live site's own (Rank Math).
const S = ' - Louisville North Campground';

export const routes = [
  { path: '/', page: 'home', title: `Home${S}`, description: 'The Closest Campground To Downtown Louisville!' },
  { path: '/activities/', page: 'activities', title: `Activities${S}`, description: 'Click the button below to make your reservation or call 812-282-4474' },
  { path: '/amenities/', page: 'amenities', title: `Amenities${S}`,
    description: 'Amenities Max Amp 50 Max Length 69′ WiFi Free Wireless Internet Snack Bar and Convenience Store Propane, Gas and Diesel for Sell on Site High Speed Internet' },
  { path: '/gallery/', page: 'gallery', title: `Gallery${S}`, description: 'Gallery Louisville North Campground' },
  { path: '/campground-map/', page: 'map', title: `Campground Map${S}`,
    description: 'From I-65 North, Take Exit 1 (Stansifer Ave.) at the stoplight turn right then go about 20 feet and turn left on to Marriott Dr. in front of the Radisson' },
  { path: '/local-attractions/', page: 'attractions', title: `Local Attractions${S}`,
    description: 'Local Attractions Louisville North Campground CHURCHILL DOWNS, INC. DERBY DINNER PLAYHOUSE BIG 4 BRIDGE FALLS OF THE OHIO FALLS OF THE OHIO INTERPRETIVE' },
  { path: '/contact-us/', page: 'contact', title: `Contact Us${S}`,
    description: 'Please use this form to send us an email with any questions or comments you may have. We will respond as soon as possible. For an even faster response, please call 812-282-4474' },
];

const norm = (p) => (p.endsWith('/') ? p : `${p}/`);
export const findRoute = (pathname) => routes.find((r) => r.path === norm(pathname));
