// ─────────────────────────────────────────────────────────────
// Everything Nneoma might want to change lives here.
// Edit this file, not the pages.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Nneoma Emmanuella Anyanwu',
  shortName: 'Nneoma Anyanwu',
  role: 'Brand & graphic designer',
  location: 'Abuja, Nigeria',
  available: 'Available for freelance & full-time',

  email: 'Gemmella005@gmail.com',                 // TODO: her real email
  web3formsKey: '3fa323f1-5f7b-4162-98a1-05cd256ee841',  // TODO: from web3forms.com (free)
  cv: '/cv/nneoma-anyanwu-cv.pdf',

  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/gemfluxcreatives?avpt=MWhweTQ4NzFnZmpjcg%3D%3D&utm_source=qr' },        // TODO
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nneoma-emmanuella-anyanwu-b94207320?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' },         // TODO
    { label: 'Behance', href: 'https://www.behance.net/nneoma' },
  ],

  clients: ['Nextar', 'Zylag', 'TEDxVeritasUni', 'KCShotIt', 'Bizkore', 'Largence','oreset'],
  tools: ['Adobe Illustrator', 'Adobe Photoshop'],

  bio: [
    "I'm a brand and graphic designer in Abuja. I design identities (logos, colour systems and everything they end up printed on) and social media content for businesses that want to look the part.",
    "I'm a graduate of Computer Science, so I treat a brand the way I treat code: as a system that has to hold together in real use, not just in the presentation.",
    'I work in Illustrator and Photoshop, and I care more about getting the small details right than adding more decoration.',
  ],

  // TODO: confirm with her
  services: [
    {
      title: 'Brand identity',
      text: 'A complete visual identity your team can actually use.',
      includes: ['Logo + variations', 'Colour palette', 'Typography', 'Merch & stationery mockups', 'Brand guide'],
    },
    {
      title: 'Social media design',
      text: 'Posts, ads and campaign sets that look like one brand, not ten.',
      includes: ['Post & story templates', 'Monthly content sets', 'Ad creatives', 'Launch campaigns'],
    },
    {
      title: 'Print & event design',
      text: 'Flyers, posters and event material that get noticed in a crowded feed or a crowded hall.',
      includes: ['Event posters', 'Flyers & price lists', 'Banners', 'Invitations'],
    },
  ],

  testimonials: [
    { quote: 'Love the work', name: 'Praise', company: '' },
    { quote: 'Very nice designs', name: 'Daniel', company: '' },
    { quote: 'Awesome work', name: 'Dave', company: '' },
  ] as { quote: string; name: string; company: string }[],

  // TODO: fill from her CV
  resume: {
    summary: 'Brand and graphic designer specialising in identity systems and social media content for Nigerian businesses.',
    experience: [
      { role: 'Freelance Brand & Graphic Designer', org: 'Gemflux Creatives', period: '2023 — Now',
        points: [
          'Brand identities for Heuvera, Largence, Qyka Groceries, The Rolling Pin, Just Food and Crumb Law',
          'Social media, campaign and event design for Nextar, Zylag, TEDxVeritasUni, KCShotIt and Bizkore',
        ] },
    ],
    education: [
      { role: 'B.Sc. Computer Science', org: 'Veritas University Bwari', period: '2022-2026' },
    ],
    skills: ['Brand identity', 'Logo design', 'Social media design', 'Print design', 'Mockups', 'Adobe Illustrator', 'Adobe Photoshop'],
  },
};