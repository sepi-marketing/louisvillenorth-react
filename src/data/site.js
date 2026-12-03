// Site-wide facts, taken verbatim from louisvillenorthcampground.com (header, footer, Contact and Campground Map
// pages). E-mail was Cloudflare-obfuscated on the live site; it is decoded here.
export const site = {
  name: 'Louisville North Campground',
  short: 'Louisville North',
  logo: 'uploads/2024/02/Logo-Lousville.png', // transparent PNG, green wordmark
  icon: 'uploads/2024/04/cropped-LNC.png', // WordPress site icon
  place: 'Clarksville, Indiana',
};

export const contact = {
  phone: '812-282-4474',
  phoneHref: 'tel:+18122824474',
  email: 'louisvillenorthcamp@gmail.com',
  street: '900 Marriott Drive',
  city: 'Clarksville, IN 47129',
  address: '900 Marriott Drive Clarksville, IN 47129',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=900+Marriott+Dr%2C+Clarksville%2C+IN+47129',
  mapEmbed: 'https://maps.google.com/maps?q=900%20Marriott%20Dr%2C%20Clarksville%2C%20IN%2047129&t=m&z=13&output=embed&iwloc=near',
  // GPS line on the Campground Map page: "Use 540 Marriott Drive. N38.27959, W85.75421"
  geo: { lat: 38.27959, lng: -85.75421 },
};

// Online booking (BookMySites) — every "Book" button on the live site uses this page.
export const booking = 'https://lnc.bookmysites.com/reservations/checkout-availability';

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/activities/', label: 'Activities' },
  { to: '/amenities/', label: 'Amenities' },
  { to: '/gallery/', label: 'Gallery' },
  { to: '/campground-map/', label: 'Campground Map' },
  { to: '/local-attractions/', label: 'Local Attractions' },
  { to: '/contact-us/', label: 'Contact Us' },
];
