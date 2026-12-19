/**
 * Church facts and wording.
 * Handwritten church notes in CHURCH-NOTES.md override the harvested wording from
 * https://puchong.cdpc.my/ wherever they differ. Do not add unconfirmed facts;
 * record open questions in CONTENT-QUESTIONS.md.
 */

export const SITE_ORIGIN = 'https://a212437.github.io';
export const BASE_PATH = '/cdpcexample4';
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}/`;
export const SITE_NAME = 'CDPC Puchong';

export const church = {
  name: 'CDPC Puchong',
  legalName: 'City Discipleship Presbyterian Church',
  tagline:
    'Christ-centred worship, Scripture-based preaching and grace-enabled spirituality.',
  who: 'A diverse family rooted in Christ, renewed by grace.',
  gatheredFor: 'Followers of Jesus gathered in Puchong for:',
  distinctives: [
    'Christ-centred worship',
    'Scripture-based preaching',
    'Grace-enabled spirituality',
  ],
  what:
    'The story we live in is the story in the Bible which is the true, infallible and inerrant Word of God.',
  when: 'Our worship service is held on Sundays at 9:00 AM.',
  word: 'We seek to centre ourselves on Christ and the Word.',
  serviceDay: 'Sunday',
  serviceTime: '9:00 AM',
  serviceDayTime: 'Sundays at 9:00 AM',
  worshipLead:
    'Worship that centres on Christ, celebrates who God is as revealed through Christ.',
  gatherTo: [
    'worship God',
    'hear God’s Word',
    'respond in obedience',
    'fellowship with one another',
  ],
  address: {
    lines: [
      'Unit B-01, 7th Floor',
      'IOI Boulevard, Jalan Kenari 5',
      'Bandar Puchong Jaya',
      '47170 Puchong, Selangor',
      'Malaysia',
    ],
    short: '7th Floor, IOI Boulevard, Puchong Jaya',
    schema: {
      streetAddress: 'Unit B-01, 7th Floor, IOI Boulevard, Jalan Kenari 5',
      addressLocality: 'Bandar Puchong Jaya, Puchong',
      addressRegion: 'Selangor',
      postalCode: '47170',
      addressCountry: 'MY',
    },
  },
  coordinates: {
    latitude: 3.046102096929712,
    longitude: 101.61840197363816,
  },
  links: {
    facebook: 'https://www.facebook.com/CDPCpuchong/',
    childrensLibraryFacebook: 'https://www.facebook.com/Childrenlibrary/',
    whatsapp: 'https://wa.me/message/G6JYSQCRF6H7K1',
    maps: 'https://www.google.com/maps/search/?api=1&query=3.046102096929712%2C101.61840197363816',
    waze: 'https://www.waze.com/ul?ll=3.046102096929712%2C101.61840197363816&navigate=yes&zoom=17',
  },
  embeds: {
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.1811069471673!2d101.61840197363816!3d3.046102096929712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc4b982e7255ef%3A0x6b302d33d52fa443!2sCDPC%20Puchong!5e0!3m2!1sen!2smy!4v1700657988332!5m2!1sen!2smy',
    calendar:
      'https://calendar.google.com/calendar/embed?showTitle=0&height=600&wkst=1&bgcolor=%23ffffff&src=27q4ebbj1l9tejf04k199be12o%40group.calendar.google.com&color=%23711616&ctz=Asia%2FSingapore',
  },
  source: {
    home: 'https://puchong.cdpc.my/',
    about: 'https://puchong.cdpc.my/who-we-are',
    leadership: 'https://puchong.cdpc.my/who/leadership',
    beliefs: 'https://puchong.cdpc.my/what-we-believe',
    worship: 'https://puchong.cdpc.my/worship',
    when: 'https://puchong.cdpc.my/when-we-gather',
    where: 'https://puchong.cdpc.my/where-we-gather',
    sermons: 'https://puchong.cdpc.my/sermon',
    calendar: 'https://puchong.cdpc.my/when/calendar',
    library: 'https://puchong.cdpc.my/childrens-library',
    news: 'https://puchong.cdpc.my/news',
    contact: 'https://puchong.cdpc.my/where-we-gather',
  },
} as const;

export const library = {
  intro:
    'A great collection of English children’s books with a Story Time session for children and adults to enjoy a good book together.',
  day: 'Saturday',
  time: '10:00 AM – 12:00 PM',
  hours: 'Saturday, 10:00 AM – 12:00 PM',
  storyTime: 'For children and adults',
  collection: 'English children’s books',
} as const;
