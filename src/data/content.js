// Every heading, paragraph, list item and image of louisvillenorthcampground.com, verbatim except the typo and
// template-leftover fixes the owner approved on 2026-12-03 (listed in AUDIT.md §3 and §5). Heading levels match the original pages; `npm run
// verify:content` checks that against the crawl. Images are referenced by their original wp-content path.
// [text](href) marks a link inside copy.

// ---------------------------------------------------------------- Home
export const home = {
  hero: {
    // The live H1 read "Welcome to Welcome to Louisville North…"; the repeated "Welcome to" was dropped (approved
    // 2026-12-03, AUDIT.md §5). Rendered as the small "Welcome to" line + the large rest.
    h1Lead: 'Welcome to',
    h1: 'Louisville North Campground RV, Tent, and Cabin Camping',
    tagline: 'The Closest Campground To Downtown Louisville!',
    image: { k: 'uploads/2024/04/DSC_1118-scaled-2.jpg', alt: 'Camping cabins at Louisville North Campground' },
  },
  about: {
    h5: 'About Us',
    paragraphs: [
      'Just a few minutes from downtown Louisville, Kentucky Quick-and-easy access from I-65 Our Campground makes an ideal base camp for attending the city’s major events, conventions, and myriad attractions. You’ll find all the conveniences you need here, including full hookups with Wi-Fi, high-speed internet and up to 30 channels on the regular antenna at every RV Site. RV service is available next door.',
      'Enjoy a city full of shops, restaurants and sporting events. Visit Churchill Downs and its Kentucky Derby Museum. Take the kids to the Louisville Science Center, the Louisville Slugger Museum and the Louisville Zoo. Max pull thru: 70 feet. Your hosts: Barbara Ringo and Pam Moore. Click here for Cancellation Policy',
    ],
  },
  // The three photos on the live page are broken (HTTP 404, left over from another site); campground photos
  // from the same media library stand in. See AUDIT.md.
  stays: [
    { h2: 'RV Sites', strong: 'Pull Thru or Back In – 20, 30 and 50 Amp Full Hookups', text: 'Nice paved sites for all sized rigs. Close to all campground amenities. Only minutes from Louisville.',
      image: { k: 'uploads/2024/04/Gallery-3.jpeg', alt: 'Paved RV sites with full hookups' } },
    { h2: 'Cabins', strong: '1 Room Camping Cabin', text: 'Our cabins sleep 4 people in a double bed and bunk bed. Enjoy your front porch swing, cook a meal on the grill or eat on the nice table out front. Very clean restrooms and showers close by.',
      image: { k: 'uploads/2024/04/DSC_1118-scaled-1.jpg', alt: 'Wooden camping cabins with front porches' } },
    { h2: 'Tent Sites', strong: 'Tent, Water/Electric', text: 'No need to rough it in the electric sites. Bring the coffee pot and toaster. These sites are all close to our showers and very clean restrooms. Room for your rover as well and Pets are allowed.',
      image: { k: 'uploads/2024/04/Gallery-8.jpeg', alt: 'Shaded grassy sites at the campground' } },
  ],
  book: 'Book',
  amenities: {
    h2: 'Amenities',
    text: 'Come relax and unwind with us. Our establishment isn’t just a destination for leisure; it’s a welcoming community that offers a range of amenities for our treasured guests. We carefully handpicked these facilities with your ultimate comfort in mind.',
    cta: 'See More',
    image: { k: 'uploads/2024/04/DSC_1147-scaled-1.jpg', alt: 'Campground store, fuel station and RV sites' },
  },
  attractions: {
    h2: 'Local Area Attractions',
    h2b: 'Welcome To Louisville',
    text: 'Just a few minutes from downtown Louisville, Kentucky Quick-and-easy access from I-65 Our Campground makes an ideal base camp for attending the city’s major events, conventions, and myriad attractions.',
    cta: 'See More',
    slides: [
      { k: 'uploads/2024/04/Local-Attractions.jpg', alt: 'Local-Attractions' },
      { k: 'uploads/2024/04/Local-Attractions-2.jpg', alt: 'Local-Attractions-2' },
      { k: 'uploads/2024/04/Local-Attractions-3.jpg', alt: 'Local-Attractions-3' },
    ],
  },
};

// ---------------------------------------------------------------- Activities
export const activities = {
  h1: 'Activities',
  intro: ['Click the button below to make your reservation', 'or call 812-282-4474'],
  cta: 'Book Here!',
  eyebrow: 'Things To Do',
  hero: { k: 'uploads/2024/04/bike-ride1.jpg', alt: 'Cyclist riding at sunset' },
  sections: [
    { h2: 'Shopping', image: { k: 'uploads/2024/04/Louiseville-north-campground-shopping.jpg', alt: 'One people alone. A senior woman enjoys evening shopping while taking advantage of offers and discounts. On his arm a lot of shopping bags while she looks at her cell phone' },
      items: ['Greentree Mall is 4 miles away [greentreemall.com](https://www.greentreemall.com/)', 'Bass Pro 4 miles away [basspro.com](https://www.basspro.com/)', 'Walmart is 4 miles away [walmart.com](https://www.walmart.com/)', 'Lowes/Home Depot are 4 miles away.', 'Target, Best Buy, Sam’s Club, Old Navy, Pet Smart, Kroger, Meijer and TJ Maxx are all 4 miles away.'] },
    { h2: 'Dining', image: { k: 'uploads/2024/04/dining.jpeg', alt: 'dining' },
      items: ['Kingfish', 'Hooters', 'Harry’s Taphouse'] },
    { h2: 'Walking / Biking', image: { k: 'uploads/2024/04/bike-ride1.jpg', alt: 'Cyclist on a trail' },
      items: ['Enjoy walking and biking on the Lewis and Clark Heritage Trail.', 'Ride your bike across the Ohio River to downtown Louisville.'] },
    { h2: 'Sports', image: { k: 'uploads/2024/04/Sports.jpg', alt: 'Sports equipment on grass' },
      items: ['Louisville Bats Baseball minor league is only 3 miles [louisvillebats.com](https://www.louisvillebats.com/)', 'U of L Basketball college team 2 miles uoflsports.com'] }, // uoflsports.com has a broken TLS certificate: not linked

  ],
};

// ---------------------------------------------------------------- Amenities
export const amenities = {
  h2: 'Amenities',
  bg: { k: 'uploads/2024/04/Amenities.jpeg', alt: 'Camping cabins along the paved loop' },
  groups: [
    { image: { k: 'uploads/2024/04/DSC_1131-scaled-1.jpg', alt: 'RV sites under shade trees' }, items: ['Max Amp 50', 'Max Length 69′', 'WiFi'] },
    { image: { k: 'uploads/2024/04/DSC_1118-scaled-1.jpg', alt: 'Camping cabins' }, items: ['Free Wireless Internet', 'Snack Bar and Convenience Store'] },
    { image: { k: 'uploads/2024/04/DSC_1147-scaled-1.jpg', alt: 'Fuel station and convenience store' }, items: ['Propane, Gas and Diesel for Sale on Site', 'High Speed Internet Broadband', '30 channels on antenna TV'] },
  ],
};

// ---------------------------------------------------------------- Campground Map
export const campgroundMap = {
  title: 'Campground Map',
  hero: { k: 'uploads/2024/04/Gallery-6.jpeg', alt: 'RV sites along the campground road' },
  siteMap: { k: 'uploads/2024/05/Louisville-North-site-Map-1.png', alt: 'Louisville North Campground site map' },
  h2: 'Directions to Louisville North',
  routes: [
    { from: 'I-65 North', text: 'From I-65 North, Take Exit 1 (Stansifer Ave.) at the stoplight turn right then go about 20 feet and turn left on to Marriott Dr. in front of the Radisson Hotel. We are at the end of the street on the left.' },
    { from: 'I-65 South', text: 'From I-65 South cross over the Ohio River heading I-65 North. Take Exit #1 (Stansifer Ave) Stay in the far left lane to the stoplight. Turn left onto Stansifer Ave. Go straight through the next light and about 20 feet past that light turn left onto Marriott Dr. in front of the Radisson Hotel. We are at the end of the street on the left.' },
    { from: 'I-64 East & I-71 North', text: 'From I-64 East and I-71 North take I-65 North cross over the Ohio River heading I-65 North. Take Exit #1 (Stansifer Ave) Stay in the far left lane to the stoplight. Turn left onto Stansifer Ave. Go straight through the next light and about 20 feet past that light turn left onto Marriott Dr. in front of the Radisson Hotel. We are at the end of the street on the left.' },
    { from: 'I-64 West', text: 'From I-64 West take I-265 East/South to I-65 South to Exit #1 (Stansifer Ave.) at the stoplight turn right then go about 20 feet and turn left on to Marriott Dr. in front of the Radisson Hotel. We are at the end of the street on the left.' },
  ],
  gps: 'GPS: Use 540 Marriott Drive. N38.27959, W85.75421',
  areaMap: { k: 'uploads/2024/04/Direction.jpg', alt: 'Area map with directions to Louisville North Campground' },
  h2Info: 'General Information',
  infoSheet: { k: 'uploads/2024/07/Louisville-N-CG-back-scaled.jpg', alt: 'General Information, area attractions, distances, antenna TV channels and campground facilities' },
  // Text version of the General Information sheet (the original shows it only as an image).
  infoText: {
    rules: [
      'Check-out time 12:00 noon or $2.00 charge per hour after 12:00 noon, and full charge after 6:00 PM daily.',
      'ONE VEHICLE PER SITE. No driving through sites or parking in grass areas.',
      'Pets must be kept inside RV and attended at all times; walked in dog walk; no leads longer than 6 feet; DROPPINGS PICKED UP.',
      'Visitors of registered campers must check in at store. Autos MUST be parked at designated areas. No visitors after 11:00 PM.',
      'The charge for overnight guests of campers is $5.00 per adult and $3.00 per child. Except through Special Events.',
      'No clotheslines. Laundry facilities are in the store.',
      'PUT TRASH IN DUMPSTER AT CENTER OF CAMPGROUND.',
      'The use of Generators is not allowed.',
      'No personal property sold on Campground.',
      'Rates subject to change.',
      'Campfires allowed with processed wood or charcoal only.',
      'Sewers must be sealed with either a screw or rubber donut seal. Strictly enforced.',
      'Water Regulators are recommended, as water pressure is 75 PSI AT SITE.',
      'All vehicle washing and major repairs prohibited.',
      'Boards required under jacks. (available in office). Strictly enforced.',
    ],
    evict: 'Management reserves the right to evict for any violation of Rules, Regulations or Laws.',
    attractions: [['Falls of the Ohio State Park & Museum', '1 mile'], ['Belle of Louisville', '2 miles'], ['Big Four Bridge', '2 miles'], ['George Rogers Clark Homesite', '2 miles'], ['Louisville Slugger Tour', '3 miles'], ['Howard Steamboat Museum', '3 miles'], ['Kentucky Fairgrounds', '5 miles'], ['Kentucky Kingdom', '6 miles'], ['Churchill Downs', '7 miles'], ['Louisville Zoo', '7 miles'], ['Riverboat Gambling', '12 miles']],
    miles: [['Lexington', '68 miles'], ['Indianapolis', '111 miles'], ['Cincinnati', '115 miles'], ['Nashville', '169 miles'], ['St. Louis', '266 miles'], ['Chicago', '309 miles']],
    channels: [['NBC', '3.1'], ['ABC', '11.1'], ['PBS', '15.1'], ['CBS', '32.1'], ['FOX', '41.1'], ['WFPE', '58.1']],
    facilities: ['All Sites Paved/Full Hook-ups', 'Free Wireless Internet', 'Camping Cabins', 'Clean Showers & Restrooms — Restroom Cleaning 10:30 AM to 11:30 AM', 'Dump Station', 'Self Service Gas/Diesel', 'Propane Gas', 'Children’s Playground', 'Convenience Store', 'Laundry Facilities & Store Hours: 8:00 AM to 9:00 PM - Last Load @ 7:00 PM', 'Taxi & Uber Service Available'],
  },
};

// ---------------------------------------------------------------- Contact
export const contactPage = {
  h2: 'CONTACT US',
  intro: 'Please use this form to send us an email with any questions or comments you may have. We will respond as soon as possible. For an even faster response, please call 812-282-4474',
  hero: { k: 'uploads/2024/04/Gallery-12.jpeg', alt: 'Louisville North Campground convenience store and propane sign' },
  form: { first: 'First', last: 'Last', email: 'Email', message: 'Comment or Message', submit: 'Submit' },
};

// ---------------------------------------------------------------- Gallery
export const gallery = {
  h2: 'Gallery',
  h2b: 'Louisville North Campground',
  hero: { k: 'uploads/2024/04/Gallery-7.jpeg', alt: 'RV sites at Louisville North Campground' },
  images: Array.from({ length: 12 }, (_, i) => ({ k: `uploads/2024/04/Gallery-${i + 1}.jpeg`, alt: `Louisville North Campground photo ${i + 1}` })),
};

// ---------------------------------------------------------------- Local Attractions
// The live page links every card to an unrelated Lexington-area site left over from another website. Approved
// fix (2026-12-03): each card links to the attraction's own official site, checked to respond. No working site
// was found for The Forest Discovery Center, so it stays unlinked. See AUDIT.md.
export const attractions = {
  h2: 'Local Attractions',
  h2b: 'Louisville North Campground',
  hero: { k: 'uploads/2024/04/3.jpg', alt: 'Big Four Bridge lit up at night over the Ohio River' },
  items: [
    ['CHURCHILL DOWNS, INC.', '1.jpg', 'https://www.churchilldowns.com/'],
    ['DERBY DINNER PLAYHOUSE', '2.jpg', 'https://derbydinner.com/'],
    ['BIG 4 BRIDGE', '3.jpg', 'https://ourwaterfront.org/feature/big-four-bridge/'],
    ['FALLS OF THE OHIO', '4.jpg', 'https://www.in.gov/dnr/state-parks/parks-lakes/falls-of-the-ohio-state-park/'],
    ['FALLS OF THE OHIO INTERPRETIVE CENTER', '5.jpg', 'https://fallsoftheohio.org/'],
    ['KENTUCKY DERBY MUSEUM', '6.jpg', 'https://www.derbymuseum.org/'],
    ['LOUISVILLE ZOO', '7.jpg', 'https://louisvillezoo.org/'],
    ['LOUISVILLE MEGA CAVERN', '8.jpg', 'https://louisvillemegacavern.com/'],
    ['HUBER ORCHARD AND WINERY', '9.jpg', 'https://www.huberwinery.com/'],
    ['MUHAMMAD ALI CENTER', '10.jpg', 'https://alicenter.org/'],
    ['KFC YUM CENTER', '11.jpg', 'https://www.kfcyumcenter.com/'],
    ['THE FOREST DISCOVERY CENTER', '12.jpg', null],
  ].map(([h3, f, href]) => ({ h3, k: `uploads/2024/04/${f}`, href })),
};

// ---------------------------------------------------------------- Footer (site-wide)
export const footer = {
  h2: 'Discover Inspiration in Your Home Away from Home!',
  cta: 'Book Here!',
  newsletter: {
    h3: 'Sign Up For Our Newsletter',
    // Live text ends "from Our Camp on the Kentucky!" (another site's name); approved fix 2026-12-03.
    text: ['Sign up with your email address to receive exciting news and information from', 'Louisville North Campground!'],
    label: 'Email Address',
    submit: 'Send',
    privacy: 'We respect your privacy',
  },
  copyright: '© 2024 COPYRIGHT. LOUISVILLE NORTH CAMPGROUND. ALL RIGHTS RESERVED. © WEBSITE DESIGN SEPI MARKETING',
  headerCta: 'Book Here',
};
