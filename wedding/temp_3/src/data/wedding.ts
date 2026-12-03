export interface StoryMilestone {
  id: string;
  year: string;
  season: string;
  title: string;
  description: string;
  location: string;
}

export interface ScheduleEvent {
  id: string;
  time: string;
  title: string;
  amharicTitle: string;
  description: string;
  location: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  location: string;
  aspect: "portrait" | "landscape" | "square";
}

export interface GuestMessage {
  id: string;
  name: string;
  message: string;
  createdAt: string;
  isDemoSeed?: boolean;
}

export interface RsvpSubmission {
  id: string;
  guestName: string;
  phone: string;
  attending: "yes" | "no";
  guestCount: number;
  dietaryOrMessage: string;
  submittedAt: string;
}

export const WEDDING_DATA = {
  couple: {
    groom: "Dawit Bekele",
    bride: "Lia Tesfaye",
    groomFirst: "Dawit",
    brideFirst: "Lia",
    monogram: "D & L",
    amharicNames: "ዳዊት እና ሊያ",
    amharicBlessing: "በአንድነት ጎጆ መመሥረት",
    amharicBlessingTranslation: "Building a home together in unity and grace",
    welcomeMessage: "Two hearts, one beautiful journey.",
    invitationBody:
      "With the blessings of our parents, elders, and cherished friends, we joyfully invite you to step across the threshold of our Gojjo sanctuary on Mount Entoto as we begin our life together.",
    rsvpDeadline: "August 15, 2027",
  },
  date: {
    displayDate: "Sunday, September 12, 2027",
    shortDate: "September 12, 2027",
    ceremonyTime: "10:00 AM EAT",
    arrivalTime: "9:00 AM EAT",
    // ISO timestamp anchored in Africa/Addis_Ababa (UTC+03:00, no DST)
    isoTarget: "2027-09-12T10:00:00+03:00",
    timezone: "Africa/Addis_Ababa",
    timezoneLabel: "Addis Ababa Time (EAT · UTC+3)",
    ethiopianCalendarNote: "Meskerem 1, 2020 E.C. · Enkutatash Weekend",
  },
  venue: {
    name: "Entoto Gojjo Sanctuary & Highland Gardens",
    shortName: "Entoto Gojjo Sanctuary",
    city: "Addis Ababa, Ethiopia",
    fullAddress:
      "Entoto Ridge Road, Eucalyptus Grove Pavilion, Gullele Sub-City, Addis Ababa, Ethiopia",
    directionsNote:
      "Located 20 minutes north of Kazanchis along the scenic Entoto mountain road. Valet and shuttle assistance from the lower stone gate begin at 8:30 AM.",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Entoto+Natural+Park+Addis+Ababa+Ethiopia",
    dressCode: "Traditional Habesha Attire or Earth-Tone Formal",
  },
  story: {
    sectionTitle: "How We Met",
    subtitle: "From a rainy afternoon macchiato in Piassa to a quiet promise under Entoto pines",
    leadParagraph:
      "It began in October 2023 during the last autumn rains in Addis Ababa, when a shared table at a tiny timber-lined coffee roastery near Churchill Avenue turned a twenty-minute shelter from the rain into three hours of effortless conversation.",
    paragraphs: [
      "Dawit had come straight from a morning site visit sketching restored heritage woodwork, while Lia was reviewing textile swatches for an upcoming community arts showcase. Neither expected that borrowing a spare chair and debating the best roast in Sidama would feel so immediately like coming home.",
      "Over the seasons that followed, Sunday mornings meant walking the misty trails of Mount Entoto, sharing jebena buna under eucalyptus canopies, and dreaming of a celebration rooted in warmth, craft, and the quiet beauty of Ethiopian tradition.",
      "Three years later, overlooking the city lights from the very stone ridge where we took our first walk together, Dawit asked a question that turned an ordinary evening into the threshold of forever.",
    ],
    quote:
      "“A gojjo is never built from timber and thatch alone; it is woven from patience, laughter, and the doors we open for one another.”",
    storyImage: "/images/story-coffee.jpg",
    storyImageAlt:
      "Dawit and Lia sharing a warm laugh over a traditional Ethiopian coffee ceremony",
    milestones: [
      {
        id: "first-coffee",
        year: "2023",
        season: "October",
        title: "A Rainy Afternoon in Piassa",
        description:
          "Shared shelter from an unexpected afternoon downpour sparked a three-hour conversation over macchiato, architectural sketches, and handwoven textiles.",
        location: "Churchill Avenue, Addis Ababa",
      },
      {
        id: "entoto-walks",
        year: "2024",
        season: "September",
        title: "Morning Trails on Mount Entoto",
        description:
          "Countless golden-hour walks beneath highland eucalyptus groves became our favorite ritual after busy weeks in the city.",
        location: "Mount Entoto, Addis Ababa",
      },
      {
        id: "proposal",
        year: "2026",
        season: "April",
        title: "The Promise at Dusk",
        description:
          "As evening lanterns flickered across the ridge, Dawit proposed beneath an ancient olive tree with a ring engraved in traditional filigree.",
        location: "Entoto Ridge Overlook",
      },
      {
        id: "gojjo-day",
        year: "2027",
        season: "September 12",
        title: "Stepping Across the Threshold",
        description:
          "We gather with family and friends in a handcrafted Gojjo sanctuary to honor our families and begin our marriage.",
        location: "Entoto Gojjo Sanctuary",
      },
    ] as StoryMilestone[],
  },
  schedule: [
    {
      id: "arrival",
      time: "9:00 AM",
      title: "Guest Arrival",
      amharicTitle: "የእንግዶች አቀባበል",
      description:
        "Warm welcome at the basalt portico with fresh highland coffee, spiced herbal tea, and traditional kitta.",
      location: "Gojjo Courtyard Terrace",
    },
    {
      id: "ceremony",
      time: "10:00 AM",
      title: "Wedding Ceremony",
      amharicTitle: "የጋብቻ ሥነ ሥርዓት",
      description:
        "Exchange of vows, parental blessings, and traditional hymnal procession inside the sunlit Gojjo sanctuary.",
      location: "Main Gojjo Pavilion",
    },
    {
      id: "photography",
      time: "12:00 PM",
      title: "Photography",
      amharicTitle: "የቤተሰብ ፎቶግራፍ",
      description:
        "Portraits with parents, elders, wedding party, and guests among the eucalyptus groves and stone arches.",
      location: "Highland Olive Grove",
    },
    {
      id: "reception",
      time: "1:00 PM",
      title: "Reception",
      amharicTitle: "የእንግዳ መስተንግዶ",
      description:
        "Afternoon cocktails, honey wine (tej) toast, acoustic krar & masinko melodies, and mingling on the lawn.",
      location: "Eucalyptus Garden Lawn",
    },
    {
      id: "dinner",
      time: "3:00 PM",
      title: "Dinner and Celebration",
      amharicTitle: "የእራት ግብዣ እና ጭፈራ",
      description:
        "Feast of traditional Ethiopian & highland cuisine followed by joyful Eskista dancing beneath warm evening lanterns.",
      location: "Sanctuary Banquet Hall",
    },
  ] as ScheduleEvent[],
  gallery: [
    {
      id: "hero-courtyard",
      src: "/images/hero-couple.jpg",
      alt: "Dawit and Lia standing beside the timber and stone Gojjo pavilion at golden hour",
      caption: "Golden hour outside the juniper-wood sanctuary",
      location: "Entoto Pavilion, Addis Ababa",
      aspect: "portrait",
    },
    {
      id: "coffee-story",
      src: "/images/story-coffee.jpg",
      alt: "Dawit and Lia laughing together over a traditional Ethiopian coffee ceremony",
      caption: "Sunday morning jebena buna where our stories first crossed",
      location: "Piassa, Addis Ababa",
      aspect: "landscape",
    },
    {
      id: "entoto-walk",
      src: "/images/gallery-walk.jpg",
      alt: "Dawit and Lia walking hand in hand along a misty eucalyptus trail on Mount Entoto",
      caption: "Walking the misty eucalyptus trails above the city",
      location: "Mount Entoto Ridge",
      aspect: "landscape",
    },
    {
      id: "shemma-hands",
      src: "/images/gallery-hands.jpg",
      alt: "Close-up of couple's hands resting on woven ivory shemma cotton and adey abeba flowers",
      caption: "Handwoven shemma cotton, olive leaves, and Meskerem blooms",
      location: "Studio Session, Addis Ababa",
      aspect: "square",
    },
    {
      id: "gojjo-dusk",
      src: "/images/gallery-gojjo.jpg",
      alt: "Traditional Ethiopian Gojjo sanctuary pavilion illuminated by warm lanterns at twilight",
      caption: "Our Gojjo sanctuary waiting beneath the twilight sky",
      location: "Entoto Gojjo Sanctuary",
      aspect: "landscape",
    },
  ] as GalleryPhoto[],
  storageKeys: {
    rsvp: "gojjo_wedding_rsvp_submissions_v1",
    guestbook: "gojjo_wedding_guest_messages_v1",
    entranceSeen: "gojjo_wedding_entrance_seen_v1",
  },
  initialGuestMessages: [
    {
      id: "seed-1",
      name: "Selamawit & Yohannes",
      message:
        "May your Gojjo always be filled with the aroma of fresh buna, gentle laughter, and endless grace. Counting the days until September!",
      createdAt: "2026-11-18T14:20:00.000Z",
      isDemoSeed: true,
    },
    {
      id: "seed-2",
      name: "Abebe Bekele",
      message:
        "Seeing the two of you build a home rooted in kindness and our heritage fills the entire family with pride. Congratulations, Dawit & Lia!",
      createdAt: "2026-11-24T09:45:00.000Z",
      isDemoSeed: true,
    },
    {
      id: "seed-3",
      name: "Hanna Tesfaye",
      message:
        "Two of the warmest souls I know—this invitation already feels like stepping into your home. Cannot wait to celebrate in Addis!",
      createdAt: "2026-11-29T18:10:00.000Z",
      isDemoSeed: true,
    },
  ] as GuestMessage[],
};
