// One place for the company's contact details, links and navigation.
// Change a phone number or portal link here and it updates across the whole site.

export const site = {
  name: 'Coldwell Banker Residential Property Management',
  shortName: 'CB Residential Property Management',
  url: 'https://cblubbockleasing.com',
  tagline: 'Your Property. Our Priority.',
  description:
    'Residential property management and rental homes in Lubbock, Texas. Full-service management for houses, duplexes, fourplexes and small apartments for over 20 years.',
  address: {
    street: '4920 S. Loop 289 Ste 100',
    city: 'Lubbock',
    state: 'TX',
    zip: '79414',
    mapUrl: 'https://maps.google.com/?q=4920+S.+Loop+289+Ste+100,+Lubbock,+Texas+79414',
    embedUrl:
      'https://maps.google.com/maps?q=4920%20S.%20loop%20289%20Ste%20100%2C%20Lubbock%2C%20Texas%2079414&t=m&z=15&output=embed&iwloc=near',
  },
  phones: {
    main: '806-784-3271',
    service: '806-799-5370',
    accounting: '806-784-3231',
    squadA: '806-784-3350',
    squadB: '806-784-3351',
    apartments: '806-784-3352',
  },
  emails: {
    general: 'leasing@cblubbock.com',
    squadA: 'squada@cblubbock.com',
    squadB: 'squadb@cblubbock.com',
    apartments: 'apartments@cblubbock.com',
    application: 'application@cblubbock.com',
    maintenance: 'maintenance@cblubbock.com',
    notices: 'notices@cblubbock.com',
    renewal: 'renewal@cblubbock.com',
    bids: 'bids@cblubbock.com',
    bookkeeping: 'bookkeeping@cblubbock.com',
    utilities: 'utilities@cblubbock.com',
  },
  links: {
    ownerPortal: 'https://coldwellrickcanup.appfolio.com/oportal/users/log_in',
    residentPortal: 'https://coldwellrickcanup.appfolio.com/connect/users/sign_in',
    maintenance: 'https://app.latchel.com/cb-lubbock-leasing/maintenance-request',
    residentBenefits: 'https://app.latchel.com/cb-lubbock-leasing/residents-benefits-link-access',
    rentalSearch:
      'https://rentengine.io/c/coldwellbankerresidentialpropertymanagement?desktopViewStartAs=grid&mobileViewStartAs=grid&sortBy=price&paginate=false&defaultSortDirection=desc&utm_source=All_Available_Properties',
    marketTracker: 'https://canva.link/a2dzz1gzwqyy5ao',
    consultation: 'https://link.supportasap.net/widget/booking/fliFqE7eHPtazhKTIvtb',
    trecConsumerNotice: 'http://www.trec.state.tx.us/pdf/forms/Miscellaneous/CN1-2.pdf',
    trecBrokerageInfo: 'https://images.static-ziprealty.com/images_personnel/v3/CB/1207/trec_1207.pdf',
  },
  // Where the contact and quote forms send their data. Leave empty until a form
  // service (for example a Cloudflare Worker, Formspree or Web3Forms) is chosen;
  // while empty the forms show the phone and email instead of a broken Submit button.
  formEndpoint: '',
};

export const tel = (n: string) => `tel:+1${n.replace(/\D/g, '')}`;

export type NavLink = { label: string; href: string; external?: boolean };
export type NavGroup = { label: string; links: NavLink[] };

// Mirrors the live site's menu, minus links that no longer exist.
export const nav: NavGroup[] = [
  {
    label: 'Properties',
    links: [
      { label: 'Search All Properties', href: '/properties-search-all/' },
      { label: 'Apartments', href: '/properties-apartments/' },
      { label: 'Andrews', href: '/properties-andrews/' },
      { label: 'Midterm Rentals', href: '/mtr-faq-guests/' },
    ],
  },
  {
    label: 'Owners',
    links: [
      { label: 'Owner Services', href: '/owner-info/' },
      { label: 'Fees – Single Family', href: '/fees-sfr/' },
      { label: 'Fees – Multifamily', href: '/fee-multifamily/' },
      { label: 'Get a Management Quote', href: '/management-quote/' },
      { label: 'About CBRPM', href: '/cbrpm-bio/' },
      { label: 'Rent Ready Standard', href: '/rent-ready-standard/' },
      { label: 'Security Device Requirements', href: '/requirements-for-security-devices/' },
      { label: 'Owner Forms', href: '/owner-forms/' },
    ],
  },
  {
    label: 'Residents',
    links: [
      { label: 'Prospective Tenants', href: '/prospective-tenants/' },
      { label: 'Tenant Qualifications', href: '/tenant-qualifications/' },
      { label: 'Maintenance Requests', href: site.links.maintenance, external: true },
      { label: 'Move In / Move Out', href: '/prospective-tenants-mimo/' },
      { label: 'Utilities', href: '/utilities/' },
      { label: 'Notice to Vacate', href: '/prospective-tenants-ntv/' },
      { label: 'Tenant Transfer Request', href: '/tenant-transfer-request/' },
      { label: 'Resident Service Programs', href: '/service-plans-2/' },
      { label: 'Resident Benefits Login', href: site.links.residentBenefits, external: true },
      { label: 'Tenant Forms', href: '/tenant-forms/' },
    ],
  },
  {
    label: 'Company',
    links: [
      { label: 'Our Staff', href: '/staff/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'Video Library', href: '/video-library/' },
      { label: 'Tenant Testimonials', href: '/testimonies/' },
      { label: 'Owner Testimonials', href: '/owner-testimonies/' },
      { label: 'Realtor Referral Program', href: '/realtor-referral-program/' },
      { label: 'Broker Compensation', href: '/broker-disclosure/' },
      { label: 'Vendors', href: '/vendor-page/' },
    ],
  },
];
