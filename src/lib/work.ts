export interface WorkProject {
  slug: string
  title: string
  service: string
  summary: string
  before: string
  after: string
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: 'driveway',
    title: 'Driveway Junk Pile',
    service: 'Junk Removal',
    summary: 'Old lumber, furniture, cabinets, bagged trash, and boxes cleared from a driveway down to the pavement.',
    before: '/work/driveway-before.jpg',
    after: '/work/driveway-after.jpg',
  },
  {
    slug: 'porch',
    title: 'Renovation Porch Cleanout',
    service: 'Construction Debris Removal',
    summary: 'Paint cans, drywall and joint-compound bags, cabinet doors, windows, and cardboard hauled off a front porch.',
    before: '/work/porch-before.jpg',
    after: '/work/porch-after.jpg',
  },
  {
    slug: 'shed',
    title: 'Backyard Shed Demolition',
    service: 'Shed Removal',
    summary: 'Two old sheds taken down and every piece hauled away, leaving open ground behind the house.',
    before: '/work/shed-before.jpg',
    after: '/work/shed-after.jpg',
  },
  {
    slug: 'courtyard',
    title: 'Courtyard Furniture Removal',
    service: 'Junk Removal',
    summary: 'Old cabinets, a display case, a grill, and bagged trash removed from a rowhome side courtyard.',
    before: '/work/courtyard-before.jpg',
    after: '/work/courtyard-after.jpg',
  },
  {
    slug: 'carport',
    title: 'Carport Debris Pile',
    service: 'Construction Cleanup',
    summary: 'Trim, molding, drywall scraps, and fixture boxes from a remodel cleared out of a carport.',
    before: '/work/carport-before.jpg',
    after: '/work/carport-after.jpg',
  },
  {
    slug: 'yard-waste',
    title: 'Side Yard Bag Removal',
    service: 'Yard Waste Removal',
    summary: 'A full row of yard-waste bags lining a side walkway, hauled away in one trip.',
    before: '/work/yard-waste-before.jpg',
    after: '/work/yard-waste-after.jpg',
  },
]

export interface Review {
  name: string
  date: string
  text: string
}

// Verified customer reviews, quoted word for word ("…" marks a shortened review).
export const REVIEWS: Review[] = [
  {
    name: 'Thomas J.',
    date: '2026-05-02',
    text: 'While we are still working with them, you cannot possibly have a better experience! These folks live all the way in PHILADELPHIA, and yet they make the trek all the way out to WILMINGTON, DE, without ANY additional costs, complaining, or other nonsense. Ed, Gino and Ericka are communicative, reasonably priced, HONEST, FRIENDLY, diligent, accommodating and professional. They will forever remain our "favorite" on this site.',
  },
  {
    name: 'Stephanie E.',
    date: '2026-06-06',
    text: 'Ed was very responsive and professional. He provided a more than competitive price for demo of two sheds and completed the work in one day. …',
  },
  {
    name: 'Kelsey t.',
    date: '2026-04-27',
    text: 'Very nice and determined to get the job done much appreciated for all the hard work !',
  },
  {
    name: 'Jean Q.',
    date: '2026-04-12',
    text: 'Walker was punctual and kept me informed of arrival time. He removed the items I had as requested.',
  },
  {
    name: 'Purvis C.',
    date: '2026-05-01',
    text: 'outstanding and professional service! Highly recommend!!!',
  },
  {
    name: 'Srinivas A.',
    date: '2026-04-30',
    text: 'Courteous and respectful',
  },
]
