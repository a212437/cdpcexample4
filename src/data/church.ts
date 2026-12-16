/**
 * Facts published by CDPC Puchong on https://puchong.cdpc.my/
 * Harvested 16 December 2026. Do not add facts that are not on the source site
 * without confirming them with the church first (see CONTENT-QUESTIONS.md).
 */

export const SITE_ORIGIN = 'https://a212437.github.io';
export const BASE_PATH = '/cdpcexample4';
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}/`;
export const SITE_NAME = 'CDPC Puchong';

export const church = {
  name: 'CDPC Puchong',
  legalName: 'City Discipleship Presbyterian Church',
  tagline: 'Christ-centred worship, Scripture-based expository preaching and grace-enabled spirituality.',
  who: 'CDPC Puchong is a church made up of diverse followers of Jesus who gather together for Christ-centred worship, Scripture-based expository preaching and grace-enabled spirituality.',
  vision:
    'We are a gathering of diverse followers of Jesus, journeying together towards Christ-centred worship, Scripture-based expository preaching and grace-enabled spirituality that overflow in service and witness to the community in Puchong and beyond.',
  what: 'Created for good but broken by evil, we believe God rescues us by his grace and renews us to be people of healing.',
  when: 'Our worship service is held on Sundays at 9:00 AM.',
  word: 'We seek to centre ourselves on Christ, the Gospel and the Word.',
  serviceDay: 'Sunday',
  serviceTime: '9:00 AM',
  serviceDayTime: 'Sundays at 9:00 AM',
  affiliation:
    'CDPC Puchong is a daughter church of City Discipleship Presbyterian Church, and a member of Gereja Presbyterian Malaysia.',
  worshipDescription:
    'We gather for fellowship on Sundays at 9:00 AM. We spend time worshiping God through songs and prayer, and we listen to our pastors and teachers speak words of hope from God’s Word.',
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
    whatsappVisit:
      'https://wa.me/60189292150?text=Hi%2C%20I%27m%20planning%20to%20visit%20this%20Sunday',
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

export const dna = [
  {
    title: 'Centred on Christ',
    text: 'We proclaim that Jesus Christ is the King of the universe and the Saviour of humankind.',
  },
  {
    title: 'Centred on Grace',
    text: 'We proclaim the good news that the way to eternal life does not depend on human effort but on God’s grace.',
  },
  {
    title: 'Centred on the Word',
    text: 'We proclaim that God speaks to us through the Bible and thereby transforms our lives.',
  },
] as const;

export const simpleGoals = [
  {
    letter: 'S',
    title: 'Seek and celebrate God',
    text: 'To glorify God in biblical, reverent, heartfelt and celebratory worship, joining the global church through the ages.',
  },
  {
    letter: 'I',
    title: 'Integrate faith and life',
    text: 'To bring the impact of the gospel to bear upon all areas of our lives: our relationships, our learning, our work and our rest.',
  },
  {
    letter: 'M',
    title: 'Make disciples across barriers',
    text: 'To share the good news of Jesus with those who have not heard it, regardless of their race, religion or socioeconomic status, and to teach them all that the Bible says.',
  },
  {
    letter: 'P',
    title: 'Plant churches',
    text: 'To establish and support new congregations where Christ can be proclaimed and worshipped.',
  },
  {
    letter: 'L',
    title: 'Love the city and families',
    text: 'To be a loving and intentional presence for our neighbours in the city, seeking to promote human flourishing and healthy families.',
  },
  {
    letter: 'E',
    title: 'Embrace Reformed theology',
    text: 'To inherit the wisdom of our theological forefathers from centuries past, so that we may guard ourselves better from errors in biblical interpretation and in church life.',
  },
] as const;

export const community = [
  {
    title: 'We worship together',
    text: 'Our church represents an international mix of cultures, generations, and mother tongues. We seek to celebrate our diversity whilst finding our common ground in Christ. Our principle of worship is based on the Gospel story and our communal relationship with Jesus Christ.',
  },
  {
    title: 'We learn together',
    text: 'God has blessed our church with individuals who are gifted in communicating God’s word. Alongside pastors and teachers, we seek to learn and grow as a church body. Our intergenerational ‘learning style’ is an eclectic mix of formal teaching, small group discussions, informal fellowship, and plenty of makan!',
  },
  {
    title: 'We find healing together',
    text: 'CDPC Puchong is part of the world-wide and historical church of Christ: we are broken people who have found hope in salvation through Jesus, God’s son. In daily life at home, in the marketplace, & in community fellowship, we seek to remind one another of God’s grace for us – His adopted children. We believe that God will redeem all things, including this broken world.',
  },
] as const;

export const library = {
  intro:
    'The Children’s Library welcomes families to read great books, play together and grow to love God and people.',
  collection:
    'This community library is catered for toddlers to adults in the Klang Valley. All our 4000+ English books are carefully chosen, many of them award-winning (e.g. Newbery and Caldecott medals).',
  hours: 'Every Saturday, 10:00 am to 2:00 pm',
  storyTime: 'Story time at 10:30 am',
} as const;
