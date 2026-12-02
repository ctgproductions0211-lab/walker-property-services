export type CustomerType =
  | 'homeowner'
  | 'property_manager'
  | 'developer'
  | 'commercial'
  | 'government'
  | 'realtor'

export const CUSTOMER_TYPE_LABELS: Record<CustomerType, string> = {
  homeowner:        'Homeowner',
  property_manager: 'Property Manager / Landlord',
  developer:        'Developer / Contractor',
  commercial:       'Commercial / Institutional',
  government:       'Government / Housing Authority',
  realtor:          'Realtor / Broker',
}

export const CUSTOMER_TYPES = Object.keys(CUSTOMER_TYPE_LABELS) as CustomerType[]

export interface AudienceLink {
  type: CustomerType
  href: string
  label: string
  short: string
}

// Order = how the paths appear in the header menu and on the home page.
export const AUDIENCE_LINKS: AudienceLink[] = [
  { type: 'property_manager', href: '/property-managers', label: 'Property Managers & Landlords', short: 'Turnovers, recurring cleanouts, and documented unit prep across your portfolio.' },
  { type: 'developer',        href: '/developers',        label: 'Developers & Contractors',      short: 'Site prep, selective demo support, debris removal, and construction cleanup.' },
  { type: 'homeowner',        href: '/homeowners',        label: 'Homeowners',                    short: 'Junk and appliance removal, estate cleanouts, moving help, and painting.' },
  { type: 'commercial',       href: '/commercial',        label: 'Commercial & Institutional',    short: 'Offices, universities, and senior living — cleanouts, furniture moves, recurring support.' },
  { type: 'government',       href: '/government',        label: 'Government & Housing',          short: 'Vacant unit turnovers, bulk removal, and documented work for public housing.' },
  { type: 'realtor',          href: '/realtors',          label: 'Realtors & Brokers',            short: 'Pre-listing cleanouts, estate prep, and painting on your listing timeline.' },
]

export interface AudiencePageData {
  type: CustomerType
  path: string
  title: string
  description: string
  eyebrow: string
  heading: string
  headingAccent: string
  intro: string
  pains: string[]
  services: { label: string; desc: string }[]
  extra?: { heading: string; body: string; bullets: string[] }
  faqs: { q: string; a: string }[]
  note?: string
}

export const AUDIENCE_PAGES: Record<'homeowner' | 'commercial' | 'government' | 'realtor', AudiencePageData> = {
  homeowner: {
    type: 'homeowner',
    path: '/homeowners',
    title: 'Philadelphia Home Junk Removal & Cleanouts | Walker',
    description: 'Junk and appliance removal, basement and garage cleanouts, estate cleanouts, moving help, and painting for Philadelphia homeowners. Free quotes.',
    eyebrow: 'For Homeowners',
    heading: 'Get your space back —',
    headingAccent: 'we haul it, clear it, and freshen it up.',
    intro: 'Basements, garages, attics, or the whole house: Walker Property Services removes the junk, helps with the move, and can paint when the space is clear. Send a few photos and get a free quote.',
    pains: [
      'A basement or garage you can’t walk through anymore',
      'Moving out with more stuff than the truck will hold',
      'Clearing out a loved one’s home and not knowing where to start',
      'Old appliances and furniture with no way to haul them',
      'No idea what removal should cost',
      'Too many separate people to call for one project',
    ],
    services: [
      { label: 'Junk & Appliance Removal', desc: 'Furniture, mattresses, appliances, boxes, and household junk — loaded and hauled away.' },
      { label: 'Basement, Garage & Attic Cleanouts', desc: 'We clear the space top to bottom so you can use it again.' },
      { label: 'Estate Cleanouts', desc: 'Handled with care and patience for families and executors.' },
      { label: 'Moving & Furniture Removal Help', desc: 'Heavy lifting for a move, and hauling away whatever you aren’t taking.' },
      { label: 'Interior Painting', desc: 'Freshen up rooms once they’re cleared — one crew, one invoice.' },
      { label: 'Dumpster Rentals', desc: '10, 15, 20, and 30 yard dumpsters if you’d rather load it yourself.' },
    ],
    faqs: [
      { q: 'What does junk removal cost?', a: 'It depends on volume and difficulty. A few items typically runs about $150–$200, a half truck load about $200–$300, and a full load about $450–$600. Stairs, appliances, and heavy debris add to the price. Photos get you an accurate quote.' },
      { q: 'Can you help with moving?', a: 'Yes. We offer moving and furniture-removal assistance, and we can haul away anything you decide not to take.' },
      { q: 'Do you handle estate cleanouts?', a: 'Yes. We clear estates for families and executors with care, and can paint and prep the home afterward if it’s being sold.' },
    ],
  },
  commercial: {
    type: 'commercial',
    path: '/commercial',
    title: 'Commercial & Institutional Facilities Support | Walker',
    description: 'Cleanouts, furniture relocation and removal, storage room clear-outs, painting, and recurring support for offices, universities, and senior living.',
    eyebrow: 'Commercial & Institutional',
    heading: 'Facilities support for offices,',
    headingAccent: 'campuses, and senior living.',
    intro: 'Universities, assisted living communities, offices, and commercial property owners use Walker Property Services for the physical work that keeps buildings ready — cleanouts, furniture moves, storage clear-outs, turnovers, and painting — scheduled around your operations and documented on every job.',
    pains: [
      'Storage rooms and basements full of surplus furniture',
      'Resident, dorm, or office move-outs on a tight window',
      'Coordinating several vendors for one facilities project',
      'Needing photo documentation for every work order',
      'Crews that disrupt staff, students, or residents',
      'No single contact for recurring facility needs',
    ],
    services: [
      { label: 'Office & Facility Cleanouts', desc: 'Desks, cubicles, filing cabinets, electronics, and debris — from one suite to a full floor.' },
      { label: 'Furniture Relocation & Removal', desc: 'Move furniture between rooms or buildings, or remove surplus for good.' },
      { label: 'Storage & Surplus Clear-outs', desc: 'Reclaim storage rooms, basements, and closets that have filled up over the years.' },
      { label: 'Resident & Dorm Room Turnovers', desc: 'Clear and prep rooms between residents or semesters.' },
      { label: 'Common-Area & Unit Painting', desc: 'Painting coordinated with the cleanout, so spaces turn over faster.' },
      { label: 'Recurring Scheduled Service', desc: 'A consistent crew on a schedule that fits your facility.' },
    ],
    extra: {
      heading: 'Built for facilities teams',
      body: 'Send your scope and your vendor requirements with your inquiry. We’ll respond with a quote and what we can provide for your onboarding process.',
      bullets: ['Work scheduled around residents, students, and staff', 'Before and after photos for every work order', 'A tracking code for every job', 'One invoice per job'],
    },
    faqs: [
      { q: 'Can you work around our residents, students, or staff?', a: 'Yes. Tell us your available windows in your request and we’ll schedule the work around your operations.' },
      { q: 'Do you offer recurring service?', a: 'Yes. Facilities with ongoing needs can set up recurring service with a consistent crew.' },
      { q: 'How do we get set up as a vendor?', a: 'Send your vendor onboarding requirements with your inquiry and we’ll respond with what we can provide.' },
    ],
  },
  government: {
    type: 'government',
    path: '/government',
    title: 'Public Housing & Government Property Services | Walker',
    description: 'Vacant unit turnovers, bulk and abandoned property removal, cleanouts, lot cleanup, and painting for housing authorities and public agencies in Philadelphia.',
    eyebrow: 'Government & Housing',
    heading: 'Vacant unit turnovers and cleanouts',
    headingAccent: 'for public housing and agencies.',
    intro: 'Housing authorities, HUD-assisted properties, and public agencies need the same physical work as any owner — turning vacant units, removing bulk and abandoned items, clearing lots — delivered with the documentation public-sector work requires.',
    pains: [
      'Vacant units waiting too long to turn',
      'Abandoned belongings and bulk items after move-outs',
      'Vacant lots collecting trash and debris',
      'Documentation needed for every unit and work order',
      'Coordinating multiple trades for one unit',
      'Scheduling across many scattered sites',
    ],
    services: [
      { label: 'Vacant Unit Turnovers', desc: 'Clear, clean, and prep units for re-occupancy.' },
      { label: 'Bulk & Abandoned Item Removal', desc: 'Furniture, appliances, and belongings left behind — removed and hauled away.' },
      { label: 'Eviction & Move-out Cleanouts', desc: 'Full cleanouts after evictions and move-outs.' },
      { label: 'Lot & Exterior Cleanup', desc: 'Trash, debris, and bulk items cleared from lots and exteriors.' },
      { label: 'Painting', desc: 'Unit painting coordinated with the turnover.' },
      { label: 'Work-Order Documentation', desc: 'Before and after photos and a tracking code for every unit.' },
    ],
    extra: {
      heading: 'Solicitations & bids',
      body: 'Send RFQs, solicitations, and bid invitations to Edward@walkerpropservices.com, call (267) 761-8500, or submit a request below. Our capabilities statement is available on request.',
      bullets: ['Request our capabilities statement', 'Send scopes, RFQs, and solicitations by email', 'Scattered-site scheduling', 'Documented work for every unit'],
    },
    faqs: [
      { q: 'How do we send a solicitation or request a quote?', a: 'Email RFQs and solicitations to Edward@walkerpropservices.com, or submit a request online and choose “Government / Housing Authority”.' },
      { q: 'Can you provide a capabilities statement?', a: 'Yes. Request it by email or through the inquiry form and we’ll send it over.' },
      { q: 'Do you document the work?', a: 'Yes. Every job gets a tracking code and before and after photos, which you can use for your records.' },
    ],
  },
  realtor: {
    type: 'realtor',
    path: '/realtors',
    title: 'Pre-Listing Cleanouts & Property Prep for Realtors | Walker',
    description: 'Pre-listing cleanouts, estate cleanouts, painting, and property prep for Philadelphia realtors and brokers — on your listing timeline. Free quotes.',
    eyebrow: 'Realtors & Brokers',
    heading: 'Get listings market-ready',
    headingAccent: 'on your timeline.',
    intro: 'When a seller’s home is full, dated, or left behind after an estate, Walker Property Services clears it out, paints, and preps the property so it shows well — coordinated as one job with one invoice.',
    pains: [
      'A seller’s house still full of belongings',
      'An estate property that needs to be emptied before listing',
      'A listing date that won’t move',
      'Juggling a hauler, a painter, and a cleaner',
      'Curb appeal dragging down first impressions',
      'Leftover items after an estate sale',
    ],
    services: [
      { label: 'Pre-Listing Cleanouts', desc: 'Clear the home so it photographs and shows well.' },
      { label: 'Estate Cleanouts', desc: 'Empty inherited properties for executors and families, with care.' },
      { label: 'Interior Painting', desc: 'Neutral, fresh paint to help a listing stand out.' },
      { label: 'Property Preparation', desc: 'Debris removal, painting, and final clean-up coordinated as one job.' },
      { label: 'Curb Appeal Cleanup', desc: 'Yard debris, old sheds, and fencing cleared from the exterior.' },
      { label: 'Post-Sale Cleanouts', desc: 'Leftover items after an estate sale or closing, hauled away.' },
    ],
    faqs: [
      { q: 'Can my seller book directly?', a: 'Yes. You can submit the request yourself or have your seller submit it — just tell us who should receive the quote.' },
      { q: 'Can you work to a listing date?', a: 'Tell us your target date in the request and we’ll quote the work and timeline to match it.' },
      { q: 'Do you handle estate properties?', a: 'Yes. We clear estates for executors, families, and attorneys and can prep the home for market afterward.' },
    ],
  },
}

export const DEMOLITION_NOTE = 'Demolition services are available for projects subject to licensing, insurance coverage, and scope review.'
