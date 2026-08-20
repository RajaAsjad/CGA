export const site = {
  name: "Common Good Alliance",
  shortName: "CGA",
  url: "https://cgacincy.org",
  city: "Cincinnati, Ohio",
  emailUser: "info",
  emailDomain: "cgacincy.org",
  get email() {
    return `${this.emailUser}@${this.emailDomain}`;
  },
  lumaUrl: "https://lu.ma/cgacincy",
  lumaEmbed:
    "https://lu.ma/embed/calendar/cal-cgacincy/events?lt=light",
  restoreCommons: "https://www.restorecommons.com/",
  nav: [
    { href: "/neww-street", label: "NEWW Street" },
    { href: "/training", label: "Training" },
    { href: "/where-we-work", label: "Where we work" },
    { href: "/about", label: "About" },
  ],
} as const;

export const home = {
  seoTitle: "Common Good Alliance | Community ownership in Cincinnati",
  seoDescription:
    "CGA works with Cincinnati neighborhoods on community ownership, neighborhood wealth, and the social and financial capital that lets residents shape where they live.",
  hero: {
    kicker: "Cincinnati",
    headline: "Neighborhoods that own their future.",
    body: "Common Good Alliance works with Cincinnati neighborhoods on community ownership, neighborhood wealth, and the social and financial capital that lets residents shape where they live. We seek an economy that is credit-worthy, inclusive, cooperative, resilient, and sustainable.",
    cta: "See what we offer",
    ctaHref: "#offerings",
  },
  whatWeDo: {
    kicker: "What we do",
    title: "We work with a neighborhood, not on it.",
    body: [
      "CGA cultivates the social infrastructure for the common good: the relationships, local assets, and business talent that let a place provide for its own well-being.",
      "We sit with residents, organizers, congregations, and small business owners as powerful agents — not as clients waiting to be rescued. The work is to produce the conditions where collective social capital can actually occur.",
      "That work is not linear. It does not arrive as a three-step program. It happens in conversations, commitments, and the slow building of ownership in a specific place.",
      "When a neighborhood has the relationships and capital to continue without us, our role is complete.",
    ],
  },
  focus: {
    kicker: "Our focus",
    title: "The domains where this work may occur.",
    intro:
      "These are not programs or destinations. They describe the ground on which CGA’s work with a neighborhood can take place.",
    areas: [
      {
        name: "Land",
        text: "The acquisition and stewardship of land so that it benefits the people who live there, rather than extracting value from them.",
      },
      {
        name: "Housing",
        text: "Rental and ownership options that keep people in place and give more residents a stake in the street they already call home.",
      },
      {
        name: "Arts and Culture",
        text: "The history, artists, and cultural life of a neighborhood as a source of belonging — not an amenity added after the fact.",
      },
      {
        name: "Food and Environment",
        text: "Local food systems and the living environment as part of neighborhood wealth, health, and mutual provision.",
      },
      {
        name: "Organizing Community Capital",
        text: "Gathering and recirculating money, credit, and commitment so that local capital serves local priorities.",
      },
      {
        name: "Neighborhood Economy",
        text: "Enterprises, jobs, and the movement of the dollar inside the community — an economy that is cooperative and built to last.",
      },
    ],
  },
  offeringsIntro: {
    kicker: "What we offer",
    title: "Three offerings. One organization.",
    body: "NEWW Street Engagement, Training and Education, and Consulting are peers: three ways CGA works with neighborhoods, residents, foundations, and local organizations.",
  },
};

export const offerings = [
  {
    id: "neww",
    name: "NEWW Street Engagement",
    peer: true,
    href: "/neww-street",
    summary:
      "A neighborhood engagement offering for foundations, and for residents who see a possibility in their own place.",
    cta: "Learn more",
    ctaHref: "/neww-street",
    conversationHref: "/neww-street#contact",
    image: "/images/site/events-img1.webp",
    alt: "Neighbors gathered around a table, sharing a meal outdoors.",
  },
  {
    id: "training",
    name: "Training and Education",
    peer: true,
    href: "/training",
    summary:
      "Scheduled workshops and events, plus forthcoming educational offerings still taking shape — kept distinct on purpose.",
    cta: "See the calendar",
    ctaHref: "/training",
    conversationHref: "/training#forthcoming",
    image: "/images/site/events-img4.webp",
    alt: "People in a workshop and education setting.",
  },
  {
    id: "consulting",
    name: "Consulting",
    peer: true,
    href: "/#contact",
    summary:
      "Available to neighborhood organizations and nonprofits. Mostly referral work — present, not pursued as a pitch.",
    cta: "Start a conversation",
    ctaHref: "/?topic=consulting#contact",
    conversationHref: "/?topic=consulting#contact",
    image: "/images/site/24.jpg",
    alt: "A professional standing outside a civic building, ready for a conversation.",
  },
] as const;

export const neww = {
  seoTitle: "NEWW Street Engagement | Common Good Alliance",
  seoDescription:
    "NEWW Street Engagement is a CGA offering for foundations and for residents who see a possibility in their own Cincinnati neighborhood.",
  hero: {
    kicker: "A CGA offering",
    title: "NEWW Street Engagement",
    body: "A way of working with a neighborhood so that residents — not a distant program — hold the future of the street. Written for a foundation that needs to evaluate it, and for a neighbor who should never be put off by it.",
  },
  what: {
    title: "What it is",
    body: [
      "NEWW Street Engagement is how Common Good Alliance sits with a neighborhood long enough for community ownership, neighborhood wealth, and social capital to become real — not slogans.",
      "It is an offering of CGA. It is not a separate organization, and it does not replace the CGA name. If you are a resident who has noticed something possible on your block, this is for you as much as it is for a funder.",
      "The work treats people as the solution in their own place. It does not begin with a needs assessment. It begins with conversation, commitment, and the assets already present.",
    ],
  },
  includes: {
    title: "What it includes",
    items: [
      {
        title: "A presence in a specific place",
        text: "Engagement is geographic. It happens in a neighborhood with a name — a street, a congregation, a school district, a set of people who have to look at one another.",
      },
      {
        title: "Conversation as the delivery system",
        text: "Small groups. Questions designed to build relationship rather than extract data. The kind of talk that leads to a commitment, not a report.",
      },
      {
        title: "Local assets, not imported solutions",
        text: "Land, housing, culture, food, capital, and local enterprise are the domains. What a neighborhood already has is the starting inventory.",
      },
      {
        title: "Room for both residents and institutions",
        text: "A foundation can evaluate the offering. A resident should be able to walk in without translation. The language has to hold both.",
      },
    ],
  },
  ends: {
    title: "Where it ends",
    body: "NEWW Street Engagement ends when the neighborhood can continue without CGA in the room — when relationships, ownership, and capital are in local hands. CGA does not keep a neighborhood as a client. We do not take the future of the street with us when we leave, and we do not pretend the work is a product with a finish line on our calendar.",
  },
  ctaNote:
    "If this sounds like your neighborhood, or like work a foundation should stand behind, start a conversation. There is no phone number. Write to us.",
};

export const training = {
  seoTitle: "Training and Education | Common Good Alliance",
  seoDescription:
    "CGA’s scheduled education and events register on Luma. Forthcoming offerings, including Community Capital, are listed separately until they have a date.",
  hero: {
    kicker: "A CGA offering",
    title: "Training and Education",
    body: "Two distinct areas: sessions that already have dates, and offerings still being designed. Registration is never confused with interest. Some scheduled sessions are paid. Some are free. Both appear on the same public calendar.",
  },
  scheduled: {
    kicker: "Has a date",
    title: "Scheduled education and events",
    body: "When an offering has a date, it lives on CGA’s Luma calendar. Registration and payment, if any, complete on Luma — not on this site — so tools such as Apple Pay remain available. The calendar holds public events only, and it updates itself. Sessions appear and expire without anyone editing this page.",
    note: "The calendar may include both paid and free public events. A current workshop is Small Group: a four-hour in-person session covering six conversations, at $60 per participant.",
    workshop: {
      name: "Small Group",
      meta: "Four hours · in person · $60 per participant",
      text: "Six conversations, held in a room with other people. This is the current dated workshop format. Register on Luma when a session is listed.",
    },
  },
  forthcoming: {
    kicker: "Not yet scheduled",
    title: "Forthcoming educational offerings",
    body: "Some work is still being designed. It does not belong on the Luma calendar until it has an event. If you want to be part of what comes next, start a conversation — that is interest, not registration.",
    items: [
      {
        name: "Community Capital",
        status: "In development",
        text: "An educational offering on how communities generate, hold, and recirculate capital. Dates and format are not set. This is not open for registration.",
      },
    ],
    cta: "Start a conversation",
    ctaNote:
      "Tell us you are interested in Training and Education. We will not add you to a mailing list unless you separately ask.",
  },
};

export const whereWeWork = {
  seoTitle: "Where we work | Common Good Alliance",
  seoDescription:
    "Evidence of CGA’s work in Cincinnati: a completed engagement in North College Hill, and work in progress in Westwood.",
  hero: {
    kicker: "Evidence and context",
    title: "Where we work",
    body: "This is not another offering. It is the work on the ground — two neighborhoods, named, with their status told plainly.",
  },
  places: [
    {
      slug: "north-college-hill",
      name: "North College Hill",
      status: "Completed engagement",
      statusTone: "complete" as const,
      image: "/images/site/ourwork-4.webp",
      alt: "Aerial view of a residential neighborhood, from CGA’s existing site photography.",
      lede: "A completed NEWW Street Engagement in a small city at the crossroads of Hamilton County — walkable, central, and long defined by other people’s headlines.",
      body: [
        "North College Hill sits eighteen minutes from everywhere in the county, and still has to fight to be seen as more than a parking-lot story. CGA’s engagement there sat with people who were already doing the work of coming back together: MotioNCH, Journey Church, neighbors who walked across the street about a pile of leaves and ended up leading a housing committee.",
        "Founding CGA members worked with MotioNCH using questions designed to build relationship rather than gather data. The point was never to decide things for the youth of the city, or to import a plan. It was to sit with people until a commitment conversation was possible.",
        "The engagement is complete. The neighborhood’s story is not. What remains belongs to North College Hill.",
      ],
    },
    {
      slug: "westwood",
      name: "Westwood",
      status: "In progress",
      statusTone: "progress" as const,
      image: "/images/site/ourwork-5.webp",
      alt: "Downtown buildings against a bright sky, from CGA’s existing site photography.",
      lede: "An engagement underway, in collaboration with Westwood Works and Westwood First Presbyterian Church. Clearly in progress — not a finished case.",
      body: [
        "The Westwood Common Good Project is a simple idea: strong communities are built on strong relationships. Workshops explore community capital, housing, land, and renter equity. The real work is happening between neighbors who are building trust and the social capital needed to move Westwood forward together.",
        "CGA is one partner in the room, not the owner of the neighborhood. Westwood Works and Westwood First Presbyterian Church convene with us. Sessions have been held at 3011 Harrison Avenue, open to the community.",
        "This page will not get ahead of the work. Westwood is in progress.",
      ],
    },
  ],
};

export const about = {
  seoTitle: "About | Common Good Alliance",
  seoDescription:
    "Common Good Alliance is a Cincinnati-based community development organization. Learn who we are, how we are structured, and who we work with.",
  hero: {
    kicker: "About CGA",
    title: "A Cincinnati organization, for Cincinnati neighborhoods.",
    body: "Common Good Alliance is a community development organization based in Cincinnati. We work with neighborhoods on community ownership, neighborhood wealth, and the social and financial capital that lets residents shape where they live.",
  },
  who: {
    title: "Who we are",
    body: [
      "CGA was founded by people who have spent their lives asking what happens when communities are treated as the solution rather than the problem. Peter Block is among the founders. Derek Peebles is a founding member. The work is local, relational, and allergic to rescue narratives.",
      "We champion economic and cultural equity in Cincinnati’s neighborhoods. That includes a particular commitment to a thriving Black economy — credit-worthy, inclusive, cooperative, resilient, and sustainable — and to small business owners and operators of color providing for their own and the community’s well-being.",
      "We believe in harnessing the collective power of residents to invest in land, housing, arts, food, capital, and local enterprise. We do not run a journalism arm, a think tank, or a public blog. We do the work in places.",
    ],
  },
  structure: {
    title: "Structure",
    body: "CGA is the parent. NEWW Street Engagement, Training and Education, and Consulting are offerings inside CGA. They are peers. None of them is the organization. This site is a CGA site.",
    values: ["Compassion", "Trust", "Radical collaboration"],
    vision:
      "A flourishing local economy in Cincinnati that creates well-being, peace, economic empowerment, and a sense of belonging for all.",
    mission:
      "To cultivate the social infrastructure for the common good by investing in local assets and business talent, while leveraging the economic power of the Black dollar within our community.",
  },
  partners: {
    title: "Partners",
    intro:
      "CGA’s strength is collaborative. We work across congregations, neighborhood organizations, and civic tables. Partners named here are those already public in the work.",
    list: [
      {
        name: "Westwood Works",
        text: "Neighborhood partner on the Westwood Common Good Project.",
      },
      {
        name: "Westwood First Presbyterian Church",
        text: "Host and collaborator for Westwood gatherings at 3011 Harrison Avenue.",
      },
      {
        name: "MotioNCH",
        text: "Neighborhood alliance in North College Hill, where CGA members sat in monthly conversation.",
      },
      {
        name: "Journey Church, North College Hill",
        text: "A congregation choosing to serve its city rather than operate as a club.",
      },
    ],
  },
};

export const contactCopy = {
  kicker: "Contact",
  title: "Start a conversation.",
  body: "One form for the whole site. Say who you are and what you are writing about. If you would rather write directly, the address is right here — a real organization, with a real inbox.",
  topics: [
    { value: "neww", label: "NEWW Street Engagement" },
    { value: "training", label: "Training and Education" },
    { value: "consulting", label: "Consulting" },
    { value: "other", label: "Other" },
  ],
  newsletter:
    "Send me occasional notes about CGA educational offerings. Unticked means no.",
  success:
    "Thank you. We have your message, and we will write back. If you asked about Training and Education, we have noted that interest.",
  error:
    "Something did not send. Write us directly at the address shown, and we will pick it up.",
};

export const footer = {
  blurb:
    "Common Good Alliance is a Cincinnati-based community development organization. This is a CGA site. NEWW Street is one offering within it.",
};
