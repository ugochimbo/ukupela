export const base = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';
export const email = 'info@ukupela-foundation.org';
export const phone = '+49 177 7362156';
export const phoneHref = 'tel:+491777362156';
export const donationUrl = 'https://www.paypal.com/donate?campaign_id=Q7D92XRPEK49N';

export const navigation = [
  { path: 'our-work/', label: 'Our work' },
  { path: 'about/', label: 'About' },
  { path: 'get-involved/', label: 'Get involved' },
  { path: 'contact/', label: 'Contact' },
  { path: 'donate/', label: 'Donate' },
];

export const board = [
  { name: 'Caroline Gasse', role: 'Chairperson' },
  { name: 'Abigail Gasse', role: 'Vice Chairperson' },
  { name: 'Burcu Laser', role: 'Treasurer' },
  { name: 'Tissah Kombe', role: 'Secretary' },
];

export const sponsors = [
  { name: 'Artemis Franchise GmbH', url: 'https://www.artemis-franchise.com/' },
  { name: 'DeFuTech', url: 'https://defutech.de/' },
  { name: 'MIGRApolis', url: 'https://migrapolis.de/' },
  { name: 'Ivory Tech', url: 'https://ivory.tech/' },
];

export interface Project {
  slug: string;
  title: string;
  area: 'Education' | 'Healthcare' | 'Social support';
  period: string;
  location: string;
  summary: string;
  story: { heading: string; text: string }[];
  image?: { file: string; alt: string; width: number; height: number };
}

export const projects: Project[] = [
  {
    slug: 'nazarene-community-school',
    title: 'Nazarene Community School',
    area: 'Education',
    period: '2024–2025 milestones',
    location: 'Chibombo District, Zambia',
    summary: 'A solar-powered water supply and a permanent classroom, built with the school community in Chitanda.',
    image: { file: 'nazarene-classroom.webp', alt: 'The completed Nazarene classroom block with a blue roof', width: 1024, height: 525 },
    story: [
      { heading: 'Water comes first', text: 'Ukupela and its partners completed a solar-powered water supply in 2024. The borehole served the school community and supplied water for construction on site.' },
      { heading: 'From foundations to a classroom', text: 'The parent–teacher association and local community helped dig the foundations and worked alongside contractors. The first classroom block was completed in August 2025, with a teacher’s office and rooms for storage and school records. The district councillor provided desks and chairs.' },
      { heading: 'The next phase', text: 'The foundation’s project report describes two further classrooms and improved sanitation facilities as part of the next phase.' },
    ],
  },
  {
    slug: 'liteta-district-hospital',
    title: 'Liteta District Hospital',
    area: 'Healthcare',
    period: 'Reported in 2023',
    location: 'Liteta, Zambia',
    summary: 'The children’s ward gained running water, working toilets and a place to prepare food.',
    image: { file: 'liteta-ward.webp', alt: 'A row of cots in the children’s ward at Liteta District Hospital', width: 1024, height: 768 },
    story: [
      { heading: 'Practical improvements to the ward', text: 'Ukupela contributed mattresses and cabinets, helped repair the bathtub, and repainted walls in the children’s ward. Blocked pipes had left the ward without running water.' },
      { heading: 'Working with local partners', text: 'The foundation’s project report credits Mr Nkonde with taking action on a wider renovation. The updated ward had running water, working toilets, a reception area for nurses and a kitchen area to prepare and store food.' },
    ],
  },
  {
    slug: 'youth-day-lusaka',
    title: 'Youth Day in Lusaka',
    area: 'Social support',
    period: '2021',
    location: 'Lusaka, Zambia',
    summary: 'Working with UP Zambia to provide requested supplies for young people in detention.',
    story: [
      { heading: 'Responding to a local request', text: 'On Zambia’s Youth Day in March 2021, Ukupela teamed up with Undikumbukire Project Zambia (UP Zambia). Using donor funds, the team bought items requested by an on-site contact.' },
      { heading: 'The work of UP Zambia', text: 'UP Zambia helps young people in conflict with the law access legal representation and social support and advocates for restorative justice.' },
    ],
  },
  {
    slug: 'kafwa-drop-in-centre',
    title: 'Kafwa Drop-In Centre',
    area: 'Education',
    period: '2018–2019',
    location: 'Zambia',
    summary: 'Learning materials and classroom improvements for a school founded by Rosemary Mumba.',
    story: [
      { heading: 'A school built around learners', text: 'Rosemary Mumba founded the centre to expand access to education, including for children with additional learning needs. Ukupela first visited in 2018 and contributed schoolbooks and drinks.' },
      { heading: 'Support for the classroom', text: 'After learning what the centre needed, Ukupela helped cover window glass and labour for classrooms before the rainy season. A school fundraising effort in Bonn contributed to building materials and food in 2019.' },
    ],
  },
  {
    slug: 'bethel-homes',
    title: 'Bethel Homes',
    area: 'Social support',
    period: '2018',
    location: 'Lusaka, Zambia',
    summary: 'Grocery supplies for a Lusaka children’s home run by sisters Mirriam and Hellen Mosha-Mumba.',
    story: [
      { heading: 'Meeting the people behind the home', text: 'The sisters run Bethel Homes with support from family. The home provides shelter, nutrition and educational support. The Ukupela team visited in 2018 and contributed groceries.' },
    ],
  },
  {
    slug: 'hope-school',
    title: 'Hope School',
    area: 'Education',
    period: '2017',
    location: 'Lusaka, Zambia',
    summary: 'Teaching books and clothing for Hope School in Lusaka’s Chipata compound.',
    story: [
      { heading: 'A visit to Hope School', text: 'In July 2017, the Ukupela team met the school community and contributed teaching books and clothing. Pastor Lipenga Banda led the school, a ministry of Missio Dei Christian Centre.' },
    ],
  },
  {
    slug: 'chilenje-transient-home',
    title: 'Chilenje Transient Home',
    area: 'Social support',
    period: '2014–2018',
    location: 'Lusaka, Zambia',
    summary: 'Food, school supplies and clothing for a home supporting children in Lusaka.',
    story: [
      { heading: 'Practical support over several visits', text: 'Ukupela first visited the home in 2014. The team spoke with the chief child care officer and delivered pantry staples. Further visits brought school supplies, clothing and toys.' },
      { heading: 'A community effort', text: 'Supporters in Germany collected and packed supplies, while local volunteers helped deliver them. The 2017 Christmas market in Bonn helped fund a shipment that included clothing for the home.' },
    ],
  },
];
