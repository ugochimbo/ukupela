export const base = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';
export const email = 'info@ukupela-foundation.org';
export const phone = '+49 177 7362156';
export const phoneHref = 'tel:+491777362156';
export const donationUrl = 'https://www.paypal.com/donate?campaign_id=Q7D92XRPEK49N';
export const bankDetails = {
  accountHolder: 'Ukupela Foundation e.V.',
  bank: 'Commerzbank AG',
  iban: 'DE97 3804 0007 0332 6766 00',
};

export const navigation = [
  { path: 'our-work/', label: 'Our work' },
  { path: 'about/', label: 'About' },
  { path: 'get-involved/', label: 'Get involved' },
  { path: 'contact/', label: 'Contact' },
  { path: 'donate/', label: 'Donate' },
];

export const sponsors = [
  { name: 'I.B.I.S. – Independent Bonn International School', url: 'https://ibis-school.com/', logo: 'ibis' as const },
  { name: 'Artemis Franchise GmbH', url: 'https://www.artemis-franchise.com/', logo: 'artemis' as const },
  { name: 'DeFuTech', url: 'https://defutech.de/', logo: 'defutech' as const },
  { name: 'Evangelische Kirchengemeinde Düsseldorf-Süd', url: 'https://www.evangelisch-in-duesseldorf-sued.de/', logo: 'duesseldorfSued' as const },
  { name: 'MIGRApolis', url: 'https://migrapolis.de/', logo: 'migrapolis' as const },
  { name: 'Ivory Tech', url: 'https://ivorytechgroup.com/', logo: 'ivoryTech' as const },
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
    story: [],
  },
  {
    slug: 'combat-cholera-campaign',
    title: 'Combat Cholera Campaign',
    area: 'Healthcare',
    period: '2024',
    location: 'Chainda Health Center, Lusaka, Zambia',
    summary: 'Chlorine supplies and community outreach to help prevent cholera in Chainda, with support from the Evangelische Kirchengemeinde Düsseldorf-Süd.',
    image: { file: 'combat-cholera-campaign.webp', alt: 'Cases of bottled chlorine for the cholera prevention campaign at Chainda Health Center', width: 604, height: 696 },
    story: [
      { heading: 'Funding the outbreak response', text: 'Ukupela Foundation received €550 in donations from **Evangelische Kirchengemeinde Düsseldorf-Süd** and other kind supporters. The funds helped respond to the outbreak by providing water purification supplies and raising awareness in affected communities to help prevent future outbreaks.' },
      { heading: 'Supplies for Chainda Health Center', text: 'In March 2024, Ukupela procured 192 cases of chlorine from Trade Kings, each containing twelve 250 ml bottles. Ukupela’s Zambia team delivered the supplies to Chainda Health Center in Lusaka.' },
      { heading: 'Community outreach and prevention', text: 'Clinic staff and volunteers distributed chlorine to residents in Chainda. Health specialists accompanied them and explained how to use it and how treating drinking water helps prevent cholera. The outreach emphasised that cholera prevention starts at home and encouraged households to make water treatment part of their daily routine.' },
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
    slug: 'blood-drive-donation',
    title: 'Blood Drive Donation',
    area: 'Healthcare',
    period: '2022',
    location: 'Levy Mall, Lusaka, Zambia',
    summary: 'A blood donation drive at Levy Mall in partnership with the Zambia National Blood Transfusion Service (ZNBTS).',
    image: { file: 'blood-drive-donation.webp', alt: 'Ukupela volunteers outside Levy Mall during the blood donation drive', width: 568, height: 432 },
    story: [
      { heading: 'A blood drive at Levy Mall', text: 'On 22 October 2022, Ukupela Foundation worked with the Zambia National Blood Transfusion Service (ZNBTS) and Levy Mall to host a blood donation drive in Lusaka. Levy Mall provided the venue, and a group of science students helped with the event.' },
      { heading: '22 people donated blood', text: 'Ukupela’s event report recorded 22 donations over four to five hours. Donors were offered health screening and refreshments after donating.' },
    ],
  },
  {
    slug: 'youth-day-lusaka',
    title: 'Youth Day in Lusaka',
    area: 'Social support',
    period: '2021',
    location: 'Lusaka, Zambia',
    summary: 'Working with UP Zambia to provide requested supplies for young people in detention.',
    image: { file: 'youth-day-lusaka.webp', alt: 'Supplies collected for Ukupela’s Youth Day project in Lusaka', width: 698, height: 624 },
    story: [
      { heading: 'Responding to a local request', text: 'On Zambia’s Youth Day on 12 March 2021, Ukupela teamed up with Undikumbukire Project Zambia (UP Zambia). Using donor funds, the team bought items requested by an on-site contact.' },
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
    image: { file: 'kafwa-drop-in-centre.webp', alt: 'Four women standing outside Kafwa Drop-In Centre', width: 630, height: 473 },
    story: [
      { heading: 'A school built around learners', text: 'Rosemary Mumba founded the centre to expand access to education, including for children with additional learning needs. Ukupela first visited in 2018 and contributed schoolbooks and drinks.' },
      { heading: 'Support for the classroom', text: 'After learning what the centre needed, Ukupela helped cover window glass and labour for classrooms before the rainy season. In 2019, pupils and families at an international school in Bonn raised funds through a cupcake sale. The funds went towards building materials and supplies such as mealie meal and sugar.' },
    ],
  },
  {
    slug: 'bethel-homes',
    title: 'Bethel Homes',
    area: 'Social support',
    period: '2018',
    location: 'Lusaka, Zambia',
    summary: 'Grocery supplies for a Lusaka children’s home run by sisters Mirriam and Hellen Mosha-Mumba.',
    image: { file: 'bethel-homes.webp', alt: 'Ukupela’s grocery delivery during a visit to Bethel Homes', width: 780, height: 550 },
    story: [
      { heading: 'Meeting the people behind the home', text: 'The sisters run Bethel Homes with support from family. The home was founded under Africa’s Children & Women Hope Foundation in Zambia. The home provides shelter, nutrition and educational support. The Ukupela team visited in 2018 and contributed groceries.' },
    ],
  },
  {
    slug: 'hope-school',
    title: 'Hope School',
    area: 'Education',
    period: '2017',
    location: 'Lusaka, Zambia',
    summary: 'Teaching books and clothing for Hope School in Lusaka’s Chipata compound.',
    image: { file: 'hope-school.webp', alt: 'Pastor Lipenga Banda with Ukupela team members at Hope School', width: 1024, height: 576 },
    story: [
      { heading: 'A visit to Hope School', text: 'On 27 July 2017, the Ukupela team met the school community and contributed teaching books and clothing. Pastor Lipenga Banda led the school, a ministry of Missio Dei Christian Centre.' },
    ],
  },
  {
    slug: 'chilenje-transient-home',
    title: 'Chilenje Transient Home',
    area: 'Social support',
    period: '2014–2018',
    location: 'Lusaka, Zambia',
    summary: 'Food, school supplies and clothing for a home supporting children in Lusaka.',
    image: { file: 'chilenje-transient-home.webp', alt: 'Donated supplies being unpacked at Chilenje Transient Home', width: 780, height: 550 },
    story: [
      { heading: 'Practical support over several visits', text: 'Ukupela first visited the home in 2014. The team spoke with the chief child care officer and delivered pantry staples. Ukupela sent school and basic first-aid supplies in 2015, followed by toys and clothing in 2016. The team returned with another box of donations in 2018.' },
      { heading: 'A community effort', text: 'Supporters in Germany collected and packed supplies, while local volunteers helped deliver them. The 2017 Christmas market in Bonn helped fund a shipment that included clothing for the home.' },
    ],
  },
];
