import type { StaticImageData } from "next/image";
import luxuryHeroCouple from "@/src/assets/images/luxury_hero_couple_1796203714226.jpg";
import luxuryWelcomeCloseup from "@/src/assets/images/luxury_welcome_closeup_1796203714135.jpg";
import coupleStoryCoffee from "@/src/assets/images/couple_story_coffee_1796203714640.jpg";
import venueBallroomPavilion from "@/src/assets/images/venue_ballroom_pavilion_1796203714520.jpg";
import coupleGalleryTibeb from "@/src/assets/images/couple_gallery_tibeb_1796203715135.jpg";
import couplePortraitHabesha from "@/src/assets/images/couple_portrait_habesha_1796203715845.jpg";

export type Language = "en" | "am";

export const WEDDING_IMAGES = {
  heroCouple: luxuryHeroCouple,
  welcomeCloseup: luxuryWelcomeCloseup,
  storyCoffee: coupleStoryCoffee,
  venuePavilion: venueBallroomPavilion,
  galleryTibeb: coupleGalleryTibeb,
  portraitHabesha: couplePortraitHabesha,
} as const;

export interface GalleryItem {
  id: string;
  src: StaticImageData;
  alt: { en: string; am: string };
  caption: { en: string; am: string };
  objectPosition?: "top" | "center";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "habesha-portrait",
    src: couplePortraitHabesha,
    alt: {
      en: "Couple portrait in ceremonial Habesha attire",
      am: "የማህሌት እና የዳዊት ባህላዊ የሀበሻ ልብስ ፎቶ",
    },
    caption: {
      en: "Ceremonial Habesha Kemis & Netela · Addis Ababa",
      am: "ባህላዊ የሀበሻ ቀሚስ እና ነጠላ · አዲስ አበባ",
    },
    objectPosition: "top",
  },
  {
    id: "tibeb-detail",
    src: coupleGalleryTibeb,
    alt: {
      en: "Handwoven Ethiopian tibeb detail in champagne gold and burgundy",
      am: "በእጅ የተሸመነ የወርቅ እና የወይን ጠጅ ቀለም ጥበብ",
    },
    caption: {
      en: "Handwoven Champagne & Burgundy Tibeb Textile",
      am: "በእጅ የተሸመነ ባህላዊ የጥበብ ስራ",
    },
    objectPosition: "center",
  },
  {
    id: "twilight-terrace",
    src: luxuryHeroCouple,
    alt: {
      en: "Mahlet and Dawit in luxury twilight wedding attire",
      am: "ማህሌት እና ዳዊት በሰርግ ልብስ",
    },
    caption: {
      en: "Twilight on the Stone Terrace · Addis Ababa",
      am: "የምሽት መታሰቢያ ፎቶ · አዲስ አበባ",
    },
    objectPosition: "top",
  },
  {
    id: "tomoca-coffee",
    src: coupleStoryCoffee,
    alt: {
      en: "Sharing traditional Ethiopian coffee together",
      am: "ባህላዊ የኢትዮጵያ ቡና በጋራ",
    },
    caption: {
      en: "Traditional Buna Ceremony · 2023 — 2027",
      am: "የባህላዊ ቡና ስነ-ስርዓት · 2015 — 2019",
    },
    objectPosition: "center",
  },
];

export interface WeddingEvent {
  id: string;
  tag: { en: string; am: string };
  title: { en: string; am: string };
  dateLabel: string;
  timeLabel: string;
  location: { en: string; am: string };
  startIso: string;
  endIso: string;
}

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: "ceremony",
    tag: { en: "Ceremony", am: "የጋብቻ ሥነ ሥርዓት" },
    title: { en: "Morning Garden Vows", am: "የጠዋት ቃል ኪዳን" },
    dateLabel: "ጥር 18, 2019 ዓ.ም · Jan 26, 2027",
    timeLabel: "10:00 AM (4:00 LT)",
    location: {
      en: "Kuriftu Resort & Spa Garden, Bole",
      am: "ኩሪፍቱ ሪዞርት የአትክልት ስፍራ፣ ቦሌ",
    },
    startIso: "20270126T070000Z",
    endIso: "20270126T100000Z",
  },
  {
    id: "reception",
    tag: { en: "Evening Reception", am: "የምሽት ግብዣ" },
    title: { en: "Candlelit Dinner & Music", am: "የእራት እና የሙዚቃ ምሽት" },
    dateLabel: "ጥር 18, 2019 ዓ.ም · Jan 26, 2027",
    timeLabel: "6:30 PM (12:30 LT)",
    location: {
      en: "Skylight Pavilion, Bole Medhanialem",
      am: "ስካይላይት ፓቪሊዮን፣ ቦሌ መድኃኔዓለም",
    },
    startIso: "20270126T153000Z",
    endIso: "20270126T203000Z",
  },
  {
    id: "melse",
    tag: { en: "Melse · መልስ", am: "መልስ" },
    title: { en: "Traditional Cultural Feast", am: "ባህላዊ የመልስ ግብዣ" },
    dateLabel: "ጥር 19, 2019 ዓ.ም · Jan 27, 2027",
    timeLabel: "2:00 PM (8:00 LT)",
    location: {
      en: "Bride's Family Residence, Old Airport",
      am: "የሙሽሪት ቤተሰብ ቤት፣ ኦልድ ኤርፖርት",
    },
    startIso: "20270127T110000Z",
    endIso: "20270127T170000Z",
  },
];

export const OPENING_COPY = {
  en: {
    guestEyebrow: "Private Invitation",
    guestDefault: "For Selamawit & Family",
    monogramTop: "The Wedding Of",
    coupleNames: "Mahlet & Dawit",
    dateLine: "ጥር 18, 2019 ዓ.ም · January 26, 2027",
    dateShort: "26 · 01 · 2027 · Addis Ababa",
    tapSeal: "Tap the wax seal to open",
    skipBtn: "Skip",
    langSwitcherLabel: "Language switcher",
    envelopeRegionLabel: "Sealed Wedding Invitation",
    sealButtonLabel: "Break wax seal and open wedding invitation",
  },
  am: {
    guestEyebrow: "የግል የክብር ጥሪ",
    guestDefault: "ለውድ ሰላማዊት እና ቤተሰቦቻቸው",
    monogramTop: "የሰርግ ጥሪ",
    coupleNames: "ማህሌት እና ዳዊት",
    dateLine: "ጥር 18, 2019 ዓ.ም · January 26, 2027",
    dateShort: "ጥር 18, 2019 ዓ.ም · አዲስ አበባ",
    tapSeal: "ለመክፈት ማህተሙን ይንኩ",
    skipBtn: "ይለፉ",
    langSwitcherLabel: "የቋንቋ መቀየሪያ",
    envelopeRegionLabel: "የታሸገ የሰርግ ጥሪ",
    sealButtonLabel: "የሰርግ ጥሪውን ለመክፈት ማህተሙን ይንኩ",
  },
} as const;

export const INVITATION_COPY = {
  en: {
    navLabel: "Primary navigation",
    langSwitcherLabel: "Language switcher",
    navWelcome: "Welcome",
    navStory: "Our Story",
    navEvents: "Celebration",
    navVenue: "Venue",
    navRsvp: "RSVP",
    together: "Together with their families",
    coupleTitle: "Mahlet & Dawit",
    brideName: "Mahlet",
    groomName: "Dawit",
    inviteLine: "Invite you to celebrate their wedding",
    heroDateDesktop: "ጥር 18, 2019 ዓ.ም · January 26, 2027 · Addis Ababa",
    heroDateMobile: "ጥር 18, 2019 ዓ.ም · January 26, 2027",
    scrollWelcomeLabel: "Scroll to welcome message",
    welcomeMsg:
      "“With hearts full of joy and gratitude, we invite you to be part of the beginning of our forever.”",
    welcomeCity: "Addis Ababa, Ethiopia",
    storyEyebrow: "Our Story",
    storyTitle: "Written in Addis",
    storyYears: "2023 — 2027",
    storyBodyDesktop:
      "From a rainy afternoon over Tomoca coffee to an engagement overlooking Entoto at golden hour, every chapter has led us to this celebration with the people we love most.",
    storyBodyMobile:
      "From a rainy afternoon over Tomoca coffee to an engagement overlooking Entoto at golden hour.",
    eventsEyebrow: "Celebration",
    eventsTitle: "The Wedding Weekend",
    saveDate: "Add to Calendar",
    venueEyebrow: "Venue & Directions",
    venueName: "Skylight Pavilion",
    venueDesc:
      "Bole Sub-City, Woreda 03 · 200m east of Bole Medhanialem Cathedral. Complimentary valet parking available at the East Gate.",
    directionsBtn: "Get Directions",
    galleryEyebrow: "Gallery",
    viewGalleryBtn: "View Portrait Gallery",
    countdownEyebrow: "Counting Down",
    days: "Days",
    hours: "Hrs",
    mins: "Min",
    secs: "Sec",
    rsvpEyebrow: "RSVP",
    rsvpTitle: "Confirm Your Attendance",
    acceptOpt: "Joyfully Accept",
    declineOpt: "Regretfully Decline",
    nameLabel: "Full Name",
    namePlaceholder: "Selamawit Tadesse",
    msgLabel: "Blessing or Dietary Note",
    msgPlaceholder: "Warm wishes or dietary note...",
    submitRsvp: "Confirm Response",
    rsvpDoneAccept: "We cannot wait to celebrate with you.",
    rsvpDoneDecline:
      "Thank you for letting us know. You will be in our hearts on our wedding day.",
    editResponse: "Edit Response",
    closingMsg: "Your presence will make our day unforgettable.",
    replayOpening: "Replay Sealed Opening",
    closePhotoLabel: "Close photo",
    prevPhotoLabel: "Previous photo",
    nextPhotoLabel: "Next photo",
    heroAlt: "Mahlet and Dawit in luxury twilight wedding attire",
    welcomeAlt: "Intimate editorial close-up of Mahlet and Dawit",
    storyAlt: "Mahlet and Dawit sharing traditional Ethiopian coffee",
    venueAlt: "Skylight Pavilion evening reception",
    tibebAlt: "Handwoven tibeb detail",
    closingAlt: "Mahlet and Dawit closing portrait",
  },
  am: {
    navLabel: "ዋና ማውጫ",
    langSwitcherLabel: "የቋንቋ መቀየሪያ",
    navWelcome: "መግቢያ",
    navStory: "ታሪካችን",
    navEvents: "መርሃ ግብር",
    navVenue: "ቦታ",
    navRsvp: "ምላሽ",
    together: "ከሁለቱም ቤተሰቦች ጋር",
    coupleTitle: "ማህሌት እና ዳዊት",
    brideName: "ማህሌት",
    groomName: "ዳዊት",
    inviteLine: "የሰርጋቸውን ቀን እንዲያከብሩ ይጋብዝዎታል",
    heroDateDesktop: "ጥር 18, 2019 ዓ.ም · January 26, 2027 · አዲስ አበባ",
    heroDateMobile: "ጥር 18, 2019 ዓ.ም · January 26, 2027",
    scrollWelcomeLabel: "ወደ መግቢያ መልዕክት ይውረዱ",
    welcomeMsg:
      "“በደስታ እና በምስጋና የተሞላ ልብ ይዘን የዘላለም ጉዟችንን መጀመሪያ ከእኛ ጋር እንዲካፈሉ እንጋብዝዎታለን።”",
    welcomeCity: "አዲስ አበባ፣ ኢትዮጵያ",
    storyEyebrow: "ታሪካችን",
    storyTitle: "በአዲስ አበባ የተጻፈ ፍቅር",
    storyYears: "2015 — 2019 ዓ.ም",
    storyBodyDesktop:
      "በዝናባማ ከሰዓት በቶሞካ ቡና የጀመረው ትውውቅ በእንጦጦ ተራራ ላይ ወደ ቃል ኪዳን ተሸጋገረ፤ ዛሬ ደግሞ ከምንወዳችሁ ጋር ለማክበር ተዘጋጅተናል።",
    storyBodyMobile:
      "በዝናባማ ከሰዓት በቶሞካ ቡና የጀመረው ትውውቅ በእንጦጦ ተራራ ላይ ወደ ቃል ኪዳን ተሸጋገረ።",
    eventsEyebrow: "የሰርግ መርሃ ግብር",
    eventsTitle: "የሰርጉ ዝግጅቶች",
    saveDate: "ወደ ቀን መቁጠሪያ ያክሉ",
    venueEyebrow: "ቦታ እና አቅጣጫ",
    venueName: "ስካይላይት ፓቪሊዮን",
    venueDesc:
      "ቦሌ ክፍለ ከተማ፣ ወረዳ 03 · ከቦሌ መድኃኔዓለም ቤተክርስቲያን በስተምስራቅ 200 ሜትር። በምስራቅ በር ነጻ የፓርኪንግ አገልግሎት ይገኛል።",
    directionsBtn: "አቅጣጫ ይመልከቱ",
    galleryEyebrow: "ፎቶዎች",
    viewGalleryBtn: "ፎቶዎችን ይመልከቱ",
    countdownEyebrow: "ቀሪ ጊዜ",
    days: "ቀናት",
    hours: "ሰዓት",
    mins: "ደቂቃ",
    secs: "ሰከንድ",
    rsvpEyebrow: "ምላሽ",
    rsvpTitle: "መገኘትዎን ያረጋግጡ",
    acceptOpt: "በደስታ እገኛለሁ",
    declineOpt: "ይቅርታ መገኘት አልችልም",
    nameLabel: "ሙሉ ስም",
    namePlaceholder: "ሰላማዊት ታደሰ",
    msgLabel: "መልዕክት ወይም የምግብ ምርጫ",
    msgPlaceholder: "መልካም ምኞት ወይም የምግብ ምርጫ...",
    submitRsvp: "ምላሽዎን ይላኩ",
    rsvpDoneAccept: "ከእናንተ ጋር ለማክበር በጉጉት እንጠብቃለን።",
    rsvpDoneDecline: "ስላሳወቁን እናመሰግናለን። በልባችን ውስጥ ምንጊዜም አላችሁ።",
    editResponse: "ምላሽ ያስተካክሉ",
    closingMsg: "መገኘትዎ ቀናችንን የማይረሳ ያደርገዋል።",
    replayOpening: "ማህተሙን እንደገና ይክፈቱ",
    closePhotoLabel: "ፎቶውን ዝጋ",
    prevPhotoLabel: "ቀዳሚ ፎቶ",
    nextPhotoLabel: "ቀጣይ ፎቶ",
    heroAlt: "ማህሌት እና ዳዊት በሰርግ ልብስ",
    welcomeAlt: "የማህሌት እና የዳዊት ቅርብ ፎቶ",
    storyAlt: "ማህሌት እና ዳዊት ባህላዊ የኢትዮጵያ ቡና ሲጠጡ",
    venueAlt: "የስካይላይት ፓቪሊዮን የምሽት ግብዣ ስፍራ",
    tibebAlt: "በእጅ የተሸመነ የጥበብ ዝርዝር",
    closingAlt: "የማህሌት እና የዳዊት የመዝጊያ ፎቶ",
  },
} as const;

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function formatIcsUtcStamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function downloadEventIcs(event: WeddingEvent, lang: Language) {
  const dtStamp = formatIcsUtcStamp(new Date());
  const summary = escapeIcsText(`Mahlet & Dawit — ${event.title[lang]}`);
  const location = escapeIcsText(
    `${event.location[lang]}, Addis Ababa, Ethiopia`
  );
  const description = escapeIcsText(`${event.tag[lang]} · ${event.timeLabel}`);

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mahlet and Dawit//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}-2027@mahletdawit.wedding`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${event.startIso}`,
    `DTEND:${event.endIso}`,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `mahlet-dawit-${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}
