import type { Locale } from "@/lib/i18n";

export interface LocalizedText {
  en: string;
  am: string;
}

export interface ScheduleItem {
  id: string;
  time: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  icon: "users" | "heart" | "camera" | "sparkles" | "utensils";
}

export interface StoryMilestone {
  id: string;
  period: LocalizedText;
  location: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: LocalizedText;
  location: LocalizedText;
  aspect: "portrait" | "landscape" | "square";
}

export interface GuestMessageSeed {
  id: string;
  guestName: LocalizedText;
  relationship: LocalizedText;
  message: LocalizedText;
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export const WEDDING_DATA = {
  couple: {
    groomFirst: { en: "Dawit", am: "ዳዊት" },
    groomFull: { en: "Dawit Bekele", am: "ዳዊት በቀለ" },
    brideFirst: { en: "Lia", am: "ሊያ" },
    brideFull: { en: "Lia Tesfaye", am: "ሊያ ተስፋዬ" },
    monogram: "D & L",
    amharicNames: "ዳዊት እና ሊያ",
  },
  event: {
    // Target time: September 12, 2027 at 09:00 AM Africa/Addis_Ababa (UTC+3, no DST)
    isoDateTimeEAT: "2027-09-12T09:00:00+03:00",
    timezone: "Africa/Addis_Ababa",
    displayDate: { en: "September 12, 2027", am: "መስከረም 2 ቀን 2020 ዓ.ም" },
    ethiopianCalendarNote: {
      en: "Meskerem 2, 2020 E.C.",
      am: "መስከረም 2 ቀን 2020 ዓ.ም",
    },
    dayOfWeek: { en: "Sunday", am: "እሁድ" },
    ceremonyTime: { en: "10:00 AM EAT", am: "ከጠዋቱ 4:00 ሰዓት" },
    arrivalTime: { en: "9:00 AM EAT", am: "ከጠዋቱ 3:00 ሰዓት" },
    city: { en: "Addis Ababa, Ethiopia", am: "አዲስ አበባ፣ ኢትዮጵያ" },
    venueName: {
      en: "Sheraton Addis — Lalibela Ballroom",
      am: "ሸራተን አዲስ — ላሊበላ አዳራሽ",
    },
    venueAddress: {
      en: "Taitu Street, Kirkos Sub-City, Addis Ababa, Ethiopia",
      am: "ጣይቱ ጎዳና፣ ቂርቆስ ክፍለ ከተማ፣ አዲስ አበባ፣ ኢትዮጵያ",
    },
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Sheraton+Addis+Taitu+Street+Addis+Ababa+Ethiopia",
    dressCode: {
      en: "Traditional Habesha Attire (Netela / Kemis) or Black Tie Optional",
      am: "የሀበሻ ባህላዊ ልብስ (ነጠላ / ቀሚስ) ወይም ዘመናዊ የሠርግ አለባበስ",
    },
    dressCodeNote: {
      en: "Touches of warm ivory, champagne gold, and deep burgundy are warmly welcomed.",
      am: "የነጭ፣ የሻምፓኝ ወርቅ እና የጥልቅ ወይን ጠጅ ቀለማት በደስታ ይበረታታሉ።",
    },
  },
  nav: {
    story: { en: "How We Met", am: "እንዴት ተገናኘን" },
    countdown: { en: "Countdown", am: "ቆጠራ" },
    details: { en: "Details", am: "ዝርዝሮች" },
    schedule: { en: "Schedule", am: "መርሐ ግብር" },
    gallery: { en: "Gallery", am: "ፎቶዎች" },
    rsvp: { en: "RSVP", am: "መገኘትዎን ያሳውቁ" },
    guestbook: { en: "Wishes", am: "ምኞቶች" },
  },
  entrance: {
    eyebrow: { en: "A Ceremonial Invitation", am: "የሠርግ ጥሪ" },
    buttonLabel: { en: "Open Invitation", am: "ጥሪውን ይክፈቱ" },
    hint: {
      en: "Move across the embroidery to catch the light · Tap to unfold",
      am: "ብርሃኑን ለማየት በጥልፉ ላይ ያንሸራትቱ · ለመክፈት ይንኩ",
    },
  },
  hero: {
    eyebrow: { en: "Together With Their Families", am: "ከቤተሰቦቻቸው ጋር በጋራ" },
    welcomeHeadline: {
      en: "Two hearts, one beautiful journey.",
      am: "ሁለት ልቦች፣ አንድ ውብ ጉዞ።",
    },
    welcomeSubcopy: {
      en: "We joyfully invite you to celebrate the beginning of our forever in the heart of Addis Ababa, surrounded by tradition, gratitude, and the people we love most.",
      am: "በባህል፣ በምስጋና እና ከምንወዳቸው ሰዎች ጋር በአዲስ አበባ እምብርት የዘላለም ጉዟችንን መጀመሪያ እንድታከብሩልን በታላቅ ደስታ ጋብዘንዎታል።",
    },
    scrollHint: { en: "Scroll to Explore", am: "ወደ ታች ይውረዱ" },
  },
  story: {
    eyebrow: { en: "Our Journey", am: "የፍቅር ጉዟችን" },
    title: { en: "How We Met", am: "እንዴት ተገናኘን" },
    subtitle: {
      en: "From an unhurried afternoon coffee in Bole to a lifetime promise.",
      am: "በቦሌ ካፌ ከተጋራነው ረጋ ያለ ቡና እስከ የዘላለም ቃል ኪዳን።",
    },
    leadImage: {
      src: "/images/couple-story.jpg",
      alt: "Dawit Bekele and Lia Tesfaye sharing warm conversation during golden hour in Addis Ababa",
      caption: { en: "Golden hour in Addis Ababa", am: "በአዲስ አበባ የማለዳ ጸሐይ" },
    },
    narrative: [
      {
        en: "Dawit and Lia first crossed paths on a crisp Saturday afternoon in October 2022 at a quiet bookshop café in Bole. Both had reached for the last table near the window just as an unexpected Addis rain shower began, and what started as an amused offer to share the table turned into three hours of conversation over two pots of freshly roasted Yirgacheffe.",
        am: "ዳዊት እና ሊያ ለመጀመሪያ ጊዜ የተገናኙት በጥቅምት 2015 ዓ.ም በአንድ ጸጥታ የሰፈነበት የቦሌ መጻሕፍት ካፌ ውስጥ ነበር። ያልተጠበቀ የአዲስ አበባ ዝናብ ሲጀምር ሁለቱም በመስኮቱ አጠገብ የነበረውን የመጨረሻ ጠረጴዛ ለመያዝ ሲደርሱ፣ ጠረጴዛውን በመጋራት የጀመረው ፈገግታ በሁለት ጀበና የይርጋጨፌ ቡና ለሦስት ሰዓታት ወደ ዘለቀ ሞቅ ያለ ጨዋታ ተቀየረ።",
      },
      {
        en: "Over the next four years, their lives wove together seamlessly—morning walks along Entoto’s eucalyptus trails, Sunday family lunches filled with laughter, and quiet moments cheering each other on through new chapters. By the shores of Lake Langano in spring 2026, Dawit asked a simple question Lia already knew the answer to.",
        am: "በቀጣዮቹ አራት ዓመታት ውስጥ ሕይወታቸው በውብ ሁኔታ ተሳሰረ፤ በእንጦጦ የባህር ዛፍ መንገዶች የማለዳ እግር ጉዞ፣ በሳቅ የሞቁ የእሁድ የቤተሰብ ምሳዎች እና በአዳዲስ ምዕራፎች ሁሉ እርስ በርስ መደጋገፍ። በጸደይ 2018 ዓ.ም በላንጋኖ ሐይቅ ዳርቻ ዳዊት ሊያ አስቀድማ መልሱን የምታውቀውን ጥያቄ አቀረበላት።",
      },
    ],
    milestones: [
      {
        id: "first-coffee",
        period: { en: "October 2022", am: "ጥቅምት 2015 ዓ.ም" },
        location: { en: "Bole, Addis Ababa", am: "ቦሌ፣ አዲስ አበባ" },
        title: { en: "A Shared Window Table", am: "የመስኮት አጠገብ ጠረጴዛ" },
        description: {
          en: "An autumn downpour, a quiet bookshop café, and a conversation that lasted well past dusk.",
          am: "የመኸር ዝናብ፣ ጸጥታ የሰፈነበት ካፌ እና እስከ ምሽት የዘለቀ ውብ ጨዋታ።",
        },
      },
      {
        id: "entoto-mornings",
        period: { en: "2023 – 2025", am: "2015 – 2018 ዓ.ም" },
        location: { en: "Entoto & Kazanchis", am: "እንጦጦ እና ካዛንቺስ" },
        title: { en: "Growing Side by Side", am: "ጎን ለጎን ማደግ" },
        description: {
          en: "Countless family dinners, holiday buna ceremonies, and building a home rooted in kindness.",
          am: "በርካታ የቤተሰብ እራቶች፣ የበዓላት ቡና ሥነ ሥርዓቶች እና በደግነት የታነጸ ፍቅር።",
        },
      },
      {
        id: "proposal",
        period: { en: "April 2026", am: "ሚያዝያ 2018 ዓ.ም" },
        location: { en: "Lake Langano", am: "ላንጋኖ ሐይቅ" },
        title: { en: "Forever Begins", am: "ዘላለም ይጀምራል" },
        description: {
          en: "Under a quiet acacia tree by the water at sunset, Dawit asked Lia to walk beside him for life.",
          am: "ፀሐይ ስትጠልቅ በሐይቁ ዳርቻ ከሚገኝ የግራር ዛፍ ሥር ዳዊት ሊያን የሕይወት አጋሩ እንድትሆን ጠየቃት።",
        },
      },
    ] satisfies StoryMilestone[],
  },
  countdown: {
    eyebrow: { en: "Counting Down to Forever", am: "ወደ ታላቁ ቀን የቀረው ጊዜ" },
    days: { en: "Days", am: "ቀናት" },
    hours: { en: "Hours", am: "ሰዓታት" },
    minutes: { en: "Minutes", am: "ደቂቃዎች" },
    seconds: { en: "Seconds", am: "ሰከንዶች" },
    passedTitle: {
      en: "The Celebration Has Arrived",
      am: "የደስታው ቀን ደርሷል",
    },
    passedBody: {
      en: "Thank you for sharing in the joy, blessings, and unforgettable memories of Dawit & Lia's wedding day.",
      am: "የዳዊት እና የሊያን የሠርግ ቀን ደስታ፣ ምርቃት እና የማይረሳ ትዝታ ስለተካፈሉ እናመሰግናለን።",
    },
    addisTimeLabel: { en: "Addis Ababa Time", am: "የአዲስ አበባ ሰዓት" },
    currentlyLabel: { en: "Currently", am: "አሁን" },
  },
  details: {
    eyebrow: { en: "The Celebration", am: "የበዓሉ ዝግጅት" },
    title: { en: "Wedding Details", am: "የሠርጉ ዝርዝሮች" },
    subtitle: {
      en: "Everything you need to join us as we gather with family and friends in Addis Ababa.",
      am: "በአዲስ አበባ ከቤተሰብ እና ከወዳጆች ጋር ስንሰበሰብ አብረውን ለመሆን የሚያስፈልግዎ መረጃ።",
    },
    dateTimeHeading: { en: "Date & Time", am: "ቀን እና ሰዓት" },
    guestArrivalLabel: { en: "Guest Arrival:", am: "የእንግዶች መድረሻ:" },
    ceremonyBeginsLabel: { en: "Ceremony Begins:", am: "ሥነ ሥርዓቱ የሚጀምረው:" },
    venueHeading: { en: "Wedding Venue", am: "የሠርጉ ቦታ" },
    directionsLabel: { en: "Directions", am: "አቅጣጫ ይመልከቱ" },
    copyAddressLabel: { en: "Copy Address", am: "አድራሻውን ይቅዱ" },
    copiedLabel: { en: "Copied", am: "ተቀድቷል" },
    attireHeading: { en: "Attire & Tradition", am: "አለባበስ እና ባህል" },
  },
  scheduleSection: {
    eyebrow: { en: "Order of Events", am: "የዕለቱ ቅደም ተከተል" },
    title: { en: "Wedding Day Schedule", am: "የሠርጉ ቀን መርሐ ግብር" },
  },
  schedule: [
    {
      id: "arrival",
      time: { en: "9:00 AM", am: "ጠዋት 3:00" },
      title: { en: "Guest Arrival", am: "የእንግዶች አቀባበል" },
      subtitle: {
        en: "Welcome & Morning Coffee Ceremony",
        am: "እንኳን ደህና መጣችሁ እና የማለዳ ቡና ሥነ ሥርዓት",
      },
      description: {
        en: "Guests are welcomed into the courtyard with traditional buna, sweet pastries, and gentle krar music.",
        am: "እንግዶች በባህላዊ የቡና ሥነ ሥርዓት፣ ጣፋጮች እና በለስላሳ የክራር ዜማ በግቢው ውስጥ ይቀበላሉ።",
      },
      icon: "users",
    },
    {
      id: "ceremony",
      time: { en: "10:00 AM", am: "ጠዋት 4:00" },
      title: { en: "Wedding Ceremony", am: "የጋብቻ ሥነ ሥርዓት" },
      subtitle: {
        en: "Exchange of Vows & Blessing",
        am: "ቃል ኪዳን እና የሽማግሌዎች ምርቃት",
      },
      description: {
        en: "The ceremonial entrance in traditional Kaba and Habesha attire, followed by vows and elders' blessings.",
        am: "በባህላዊ ካባ እና የሀበሻ ልብስ የሚደረግ ክብር ያለው መግቢያ፣ በመቀጠልም ቃል ኪዳን እና የሽማግሌዎች ምርቃት።",
      },
      icon: "heart",
    },
    {
      id: "photography",
      time: { en: "12:00 PM", am: "ቀን 6:00" },
      title: { en: "Photography", am: "የፎቶግራፍ ጊዜ" },
      subtitle: {
        en: "Family & Courtyard Portraits",
        am: "ከቤተሰብ እና ከእንግዶች ጋር መታሰቢያ ፎቶ",
      },
      description: {
        en: "Formal portraits with parents, bridal party, and cherished guests in the sunlit garden terrace.",
        am: "ከወላጆች፣ ከሚዜዎች እና ከተወዳጅ እንግዶች ጋር በአትክልት ስፍራው የሚነሳ የመታሰቢያ ፎቶግራፍ።",
      },
      icon: "camera",
    },
    {
      id: "reception",
      time: { en: "1:00 PM", am: "ቀን 7:00" },
      title: { en: "Reception", am: "የግብዣ አቀባበል" },
      subtitle: {
        en: "Grand Ballroom Entrance & Toasts",
        am: "ወደ ታላቁ አዳራሽ መግቢያ እና መልካም ምኞት",
      },
      description: {
        en: "The newlyweds enter the Lalibela Ballroom to celebratory ululation, toasts, and first dances.",
        am: "ሙሽሮቹ በእልልታ፣ በመልካም ምኞት እና በመጀመሪያ ውዝዋዜ ወደ ላሊበላ አዳራሽ ይገባሉ።",
      },
      icon: "sparkles",
    },
    {
      id: "dinner",
      time: { en: "3:00 PM", am: "ከሰዓት 9:00" },
      title: { en: "Dinner and Celebration", am: "ግብዣ እና ደስታ" },
      subtitle: {
        en: "Feast, Traditional Music & Eskista",
        am: "የሠርግ ግብዣ፣ ባህላዊ ሙዚቃ እና እስክስታ",
      },
      description: {
        en: "An abundant Ethiopian & international feast followed by live music, tej toasts, and evening dancing.",
        am: "የተሟላ የኢትዮጵያ እና የዓለም አቀፍ ምግቦች ግብዣ፣ የቀጥታ ሙዚቃ፣ ጠጅ እና የምሽት ጭፈራ።",
      },
      icon: "utensils",
    },
  ] satisfies ScheduleItem[],
  gallerySection: {
    eyebrow: { en: "Captured Moments", am: "የተመዘገቡ ትዝታዎች" },
    title: { en: "Couple Gallery", am: "የጥንዶች ፎቶዎች" },
    subtitle: {
      en: "Select any photograph to view it in detail.",
      am: "በዝርዝር ለማየት ማንኛውንም ፎቶ ይምረጡ።",
    },
  },
  gallery: [
    {
      id: "gal-1",
      src: "/images/gallery-1.jpg",
      alt: "Dawit and Lia in traditional burgundy and gold Ethiopian Kaba ceremonial attire",
      caption: {
        en: "Draped in ceremonial burgundy velvet and champagne-gold tilf.",
        am: "በጥልቅ ወይን ጠጅ ቬልቬት ካባ እና በወርቃማ ጥልፍ ተውበው።",
      },
      location: { en: "Addis Ababa Courtyard", am: "አዲስ አበባ ግቢ" },
      aspect: "portrait",
    },
    {
      id: "gal-2",
      src: "/images/gallery-2.jpg",
      alt: "Traditional Ethiopian wedding jewelry, gold embroidery, and coffee ceremony vessels",
      caption: {
        en: "Heirloom gold filigree and handwoven tibeb details.",
        am: "የወርቅ ጌጣጌጦች እና በእጅ የተሸመነ የጥበብ ልብስ።",
      },
      location: { en: "Morning Preparations", am: "የማለዳ ዝግጅት" },
      aspect: "landscape",
    },
    {
      id: "gal-3",
      src: "/images/gallery-3.jpg",
      alt: "Dawit and Lia laughing together overlooking the Ethiopian highlands at sunset",
      caption: {
        en: "Golden light across the hills of Bishoftu.",
        am: "በቢሾፍቱ ኮረብታዎች ላይ የወረደ የወርቅ ብርሃን።",
      },
      location: { en: "Bishoftu Highlands", am: "ቢሾፍቱ" },
      aspect: "landscape",
    },
    {
      id: "gal-4",
      src: "/images/gallery-4.jpg",
      alt: "Couple walking beneath warm ivory florals and candlelight",
      caption: {
        en: "Walking toward a shared tomorrow.",
        am: "ወደ አንድ የጋራ ነገ አብረው ሲራመዱ።",
      },
      location: { en: "Lalibela Terrace", am: "ላሊበላ በረንዳ" },
      aspect: "portrait",
    },
    {
      id: "gal-5",
      src: "/images/gallery-5.jpg",
      alt: "Close-up of couple holding hands with intricate gold Kaba embroidery",
      caption: {
        en: "Woven promises in every golden thread.",
        am: "በእያንዳንዱ የወርቅ ክር የተሸመነ ቃል ኪዳን።",
      },
      location: { en: "Portrait Session", am: "የፎቶ ጊዜ" },
      aspect: "square",
    },
  ] satisfies GalleryPhoto[],
  rsvp: {
    eyebrow: { en: "Kindly Respond", am: "እባክዎ ምላሽዎን ይስጡ" },
    title: { en: "RSVP", am: "መገኘትዎን ያረጋግጡ" },
    subtitle: {
      en: "We would be honored to celebrate September 12, 2027 with you. Please share your attendance below.",
      am: "መስከረም 2 ቀን 2020 ዓ.ም ከእርስዎ ጋር በማክበራችን ታላቅ ክብር ይሰማናል። እባክዎ መገኘትዎን ከታች ያረጋግጡ።",
    },
    fullNameLabel: { en: "Full Name", am: "ሙሉ ስም" },
    fullNamePlaceholder: { en: "e.g., Mekdes Alemu", am: "ለምሳሌ፡ መቅደስ ዓለሙ" },
    phoneLabel: { en: "Phone Number", am: "ስልክ ቁጥር" },
    optionalTag: { en: "(Optional)", am: "(አማራጭ)" },
    guestCountLabel: { en: "Number of Guests", am: "የእንግዶች ብዛት" },
    guestWordSingular: { en: "Guest", am: "እንግዳ" },
    guestWordPlural: { en: "Guests", am: "እንግዶች" },
    unableGuestOption: {
      en: "0 Guests (Unable to Attend)",
      am: "0 እንግዶች (መገኘት አልችልም)",
    },
    attendanceLabel: { en: "Attendance Confirmation", am: "የመገኘት ሁኔታ" },
    attendingOption: { en: "Joyfully Attending", am: "በደስታ እገኛለሁ" },
    unableOption: {
      en: "Regretfully Unable to Attend",
      am: "በሚያሳዝን ሁኔታ መገኘት አልችልም",
    },
    dietaryLabel: {
      en: "Dietary Preferences or Special Note",
      am: "የምግብ ምርጫ ወይም ልዩ መልእክት",
    },
    dietaryPlaceholder: {
      en: "Let us know any fasting/vegetarian preferences, allergies, or a note for Dawit & Lia...",
      am: "የጾም/የአትክልት ምግብ ምርጫ፣ አለርጂ ወይም ለዳዊት እና ለሊያ መልእክት ካለዎት ይግለጹ...",
    },
    submitLabel: { en: "Confirm RSVP", am: "መገኘቴን አረጋግጥ" },
    submittingLabel: { en: "Saving...", am: "በማስቀመጥ ላይ..." },
    cancelLabel: { en: "Cancel", am: "ሰርዝ" },
    savedHeadingAttending: {
      en: "We Cannot Wait to Celebrate With You",
      am: "ከእርስዎ ጋር ለማክበር በጉጉት እንጠብቃለን",
    },
    savedHeadingUnable: {
      en: "Thank You for Letting Us Know",
      am: "ስላሳወቁን እናመሰግናለን",
    },
    savedBody: {
      en: "Your response has been recorded for Dawit & Lia.",
      am: "ምላሽዎ ለዳዊት እና ለሊያ በተሳካ ሁኔታ ተመዝግቧል።",
    },
    responseLabel: { en: "Response", am: "ምላሽ" },
    partySizeLabel: { en: "Party Size", am: "የእንግዶች ብዛት" },
    updateButton: { en: "Update Response", am: "ምላሽ አስተካክል" },
    clearButton: { en: "Clear RSVP", am: "ምላሽ አጥፋ" },
    errors: {
      nameShort: {
        en: "Please enter your full name (at least 2 characters).",
        am: "እባክዎ ሙሉ ስምዎን ያስገቡ (ቢያንስ 2 ፊደላት)።",
      },
      nameLong: {
        en: "Name must be 80 characters or fewer.",
        am: "ስሙ ከ80 ፊደላት መብለጥ የለበትም።",
      },
      phoneInvalid: {
        en: "Please enter a valid phone number or leave this field blank.",
        am: "እባክዎ ትክክለኛ ስልክ ቁጥር ያስገቡ ወይም ባዶ ይተዉት።",
      },
      guestRange: {
        en: "Please select between 1 and 6 guests.",
        am: "እባክዎ ከ1 እስከ 6 እንግዶችን ይምረጡ።",
      },
      noteLong: {
        en: "Note must be 400 characters or fewer.",
        am: "ማስታወሻው ከ400 ፊደላት መብለጥ የለበትም።",
      },
    },
  },
  guestbook: {
    eyebrow: { en: "Blessings & Wishes", am: "ምርቃት እና መልካም ምኞቶች" },
    title: { en: "Guest Message Board", am: "የእንግዶች መልእክት" },
    subtitle: {
      en: "Leave a warm congratulatory note or blessing for Dawit & Lia.",
      am: "ለዳዊት እና ለሊያ ሞቅ ያለ የደስታ መግለጫ ወይም ምርቃት ይተዉ።",
    },
    nameLabel: { en: "Your Name", am: "ስምዎ" },
    namePlaceholder: { en: "e.g., Hana Tadesse", am: "ለምሳሌ፡ ሃና ታደሰ" },
    messageLabel: { en: "Your Blessing or Message", am: "ምርቃትዎ ወይም መልእክትዎ" },
    messagePlaceholder: {
      en: "Share a warm wish for their marriage...",
      am: "ለትዳራቸው መልካም ምኞትዎን ያጋሩ...",
    },
    submitLabel: { en: "Post Congratulatory Wish", am: "መልካም ምኞት ላክ" },
    yourNoteBadge: { en: "Your Note", am: "የእርስዎ መልእክት" },
    guestSubtitle: { en: "Wedding Guest", am: "የሠርጉ እንግዳ" },
    successPrefix: { en: "Thank you,", am: "እናመሰግናለን፣" },
    successSuffix: {
      en: "Your warm wish has been forwarded to the couple.",
      am: "ሞቅ ያለ መልካም ምኞትዎ ለጥንዶቹ ተልኳል።",
    },
    errors: {
      nameShort: {
        en: "Please enter your name (at least 2 characters).",
        am: "እባክዎ ስምዎን ያስገቡ (ቢያንስ 2 ፊደላት)።",
      },
      nameLong: {
        en: "Name must be 60 characters or fewer.",
        am: "ስሙ ከ60 ፊደላት መብለጥ የለበትም።",
      },
      msgShort: {
        en: "Please write a short blessing or message (at least 5 characters).",
        am: "እባክዎ አጭር ምርቃት ወይም መልእክት ይጻፉ (ቢያንስ 5 ፊደላት)።",
      },
      msgLong: {
        en: "Message must be 360 characters or fewer.",
        am: "መልእክቱ ከ360 ፊደላት መብለጥ የለበትም።",
      },
    },
  },
  seededMessages: [
    {
      id: "seed-1",
      guestName: { en: "Selamawit & Yohannes", am: "ሰላማዊት እና ዮሐንስ" },
      relationship: { en: "Family Friends", am: "የቤተሰብ ወዳጆች" },
      message: {
        en: "May your home always be filled with peace, warm buna, and endless laughter. Watching your journey unfold has been such a gift!",
        am: "ቤታችሁ ሁልጊዜ በሰላም፣ በሞቀ ቡና እና በማያልቅ ሳቅ ይሞላ። ጉዟችሁን ማየት ታላቅ በረከት ነው!",
      },
    },
    {
      id: "seed-2",
      guestName: { en: "Abebe Tesfaye", am: "አበበ ተስፋዬ" },
      relationship: { en: "Brother of the Bride", am: "የሙሽሪት ወንድም" },
      message: {
        en: "Dawit, welcome officially to the family. Lia, you have never looked happier. Counting down the days until Meskerem!",
        am: "ዳዊት፣ በይፋ ወደ ቤተሰባችን እንኳን ደህና መጣህ። ሊያ፣ ከመቼውም ጊዜ በላይ ደስተኛ ትመስያለሽ። መስከረምን በጉጉት እንጠብቃለን!",
      },
    },
    {
      id: "seed-3",
      guestName: { en: "Rahel Girma", am: "ራሔል ግርማ" },
      relationship: { en: "Childhood Friend", am: "የልጅነት ጓደኛ" },
      message: {
        en: "From rainy afternoons in Bole to the Lalibela Ballroom—wishing you both a lifetime of grace, health, and joy.",
        am: "ከቦሌ ዝናባማ ከሰዓት እስከ ላሊበላ አዳራሽ — ለሁለታችሁም የጸጋ፣ የጤና እና የደስታ ዘመንን እመኛለሁ።",
      },
    },
  ] satisfies GuestMessageSeed[],
  footer: {
    tagline: {
      en: "Dawit & Lia · Ethiopian Wedding Invitation · Addis Ababa",
      am: "ዳዊት እና ሊያ · የኢትዮጵያ ሠርግ ጥሪ · አዲስ አበባ",
    },
  },
} as const;
