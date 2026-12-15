/**
 * MERKARA — Bespoke Travel, Destination Weddings & Executive Concierge
 * "From runway to 'I do' — and everywhere after." / "Asia, beautifully arranged"
 *
 * ============================================================================
 * EDITABLE CONTACT & FORM CONFIGURATION
 * Change your email, phone/WhatsApp number, or Web3Forms API key below.
 * Updating values here automatically updates links across all pages.
 * ============================================================================
 */

window.MERKARA_DATA = {
  brand: {
    name: "Merkara",
    tagline: "From runway to 'I do' — and everywhere after.",
    subTagline: "Asia, beautifully arranged",

    // 1. Get your free Access Key at https://web3forms.com using your email below
    web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",

    // 2. Your primary contact email (used in Contact page, Footer & Web3Forms)
    email: "aditya2002sjv@gmail.com",

    // 3. Your phone & WhatsApp number (digits only with country code for WhatsApp)
    phoneDisplay: "+91 91635 83538",
    phoneHref: "+919163583538",
    whatsappNumber: "919163583538"
  },

  heroServices: {
    weddings: {
      tabLabel: "Destination Weddings",
      badge: "Thailand & Vietnam",
      title: "Cliffside Vows & Island Estates",
      description:
        "From Phuket headland sanctuaries to Da Nang beachfront villas—paired with a dedicated specialist, room blocks, and VIP guest transfers.",
      highlights: [
        "120+ vetted resorts & private estates in Thailand & Vietnam",
        "Guest flight, room-block & custom RSVP micro-site",
        "Legal & symbolic ceremony orchestration included"
      ],
      metaLabel: "Complimentary Initial Consultation",
      metaValue: "Packages from $8,500",
      ctaText: "Plan Your Wedding",
      ctaHref: "contact.html?service=weddings",
      image: "assets/images/hero-wedding.jpg"
    },
    limousine: {
      tabLabel: "Chauffeur & Limo",
      badge: "TH · VN · HK · UAE",
      title: "Tarmac-to-Suite VIP Transfers",
      description:
        "Flight-tracked airport meet-and-greet and executive chauffeur service across Bangkok, Phuket, Saigon, Hanoi, Hong Kong, Dubai, and Abu Dhabi.",
      highlights: [
        "Live flight monitoring & 90-minute complimentary airport wait",
        "Mercedes-Maybach, S-Class, V-Class & Toyota Alphard fleet",
        "Bilingual uniformed chauffeurs & private terminal escort"
      ],
      metaLabel: "Instant Quote Guarantee",
      metaValue: "From $95 / transfer",
      ctaText: "Book Airport Pickup",
      ctaHref: "services.html#limousine",
      image: "assets/images/limousine-vip.jpg"
    },
    corporate: {
      tabLabel: "Corporate Tours",
      badge: "MICE & Retreats",
      title: "Executive Offsites & Incentive Travel",
      description:
        "Seamless multi-day corporate retreats, leadership summits, and gala evenings in Thailand and Vietnam with single-invoice billing.",
      highlights: [
        "Groups from 12 executives to 300+ conference delegates",
        "Private boardrooms, AV production & cultural team experiences",
        "Dedicated fleet coordination from airport to gala venue"
      ],
      metaLabel: "Turnkey Corporate Desk",
      metaValue: "Custom SLA & Billing",
      ctaText: "Request Corporate Deck",
      ctaHref: "contact.html?service=corporate",
      image: "assets/images/vietnam-corporate.jpg"
    },
    personalised: {
      tabLabel: "Family & Honeymoon",
      badge: "Tailored Escapes",
      title: "Private Villas & Romantic Hideaways",
      description:
        "Unhurried itineraries shaped around your rhythm—multi-generational family villas or secluded adults-only honeymoon journeys.",
      highlights: [
        "Handpicked private pool villas & yacht day charters",
        "Dedicated driver-guide & 24/7 WhatsApp trip concierge",
        "Seamless multi-stop routes across Thailand, Vietnam & Dubai"
      ],
      metaLabel: "100% Tailor-Made",
      metaValue: "7–14 Night Journeys",
      ctaText: "Design Your Journey",
      ctaHref: "contact.html?service=personalised",
      image: "assets/images/honeymoon-family.jpg"
    }
  },

  limoRates: {
    Thailand: {
      airports: ["Bangkok Suvarnabhumi (BKK)", "Phuket International (HKT)", "Koh Samui (USM)", "Chiang Mai (CNX)"],
      baseUSD: { sedan: 95, mpv: 135, luxury: 260, sprinter: 290 }
    },
    Vietnam: {
      airports: ["Ho Chi Minh Tan Son Nhat (SGN)", "Da Nang International (DAD)", "Hanoi Noi Bai (HAN)", "Phu Quoc (PQC)"],
      baseUSD: { sedan: 90, mpv: 130, luxury: 245, sprinter: 270 }
    },
    "Hong Kong": {
      airports: ["Hong Kong International (HKG) - VIP Lounge", "HKG Private Jet Terminal", "West Kowloon Rail VIP"],
      baseUSD: { sedan: 165, mpv: 210, luxury: 380, sprinter: 420 }
    },
    UAE: {
      airports: ["Dubai International (DXB) - Marhaba VIP", "Al Maktoum (DWC) Jet Terminal", "Abu Dhabi Zayed (AUH)"],
      baseUSD: { sedan: 145, mpv: 195, luxury: 360, sprinter: 390 }
    }
  },

  testimonials: [
    {
      id: 1,
      category: "Weddings",
      client: "Meera & Aarav Kapoor",
      location: "Phuket, Thailand · 95 Guests",
      quote:
        "Merkara managed our cliffside ceremony in Kamala, negotiated room blocks for 95 guests from London and Mumbai, and had private Mercedes vans waiting at Phuket Airport for every single arrival.",
      rating: 5
    },
    {
      id: 2,
      category: "Limousine",
      client: "Julian Vance, Managing Partner",
      location: "Hong Kong (HKG) & Dubai (DXB)",
      quote:
        "Our board flies between Hong Kong, Dubai, and Bangkok weekly. Merkara is the only concierge where a 2:00 AM flight delay still means a spotless S-Class and name-board waiting the instant we clear customs.",
      rating: 5
    },
    {
      id: 3,
      category: "Corporate",
      client: "Elena Rostova, VP People",
      location: "Da Nang & Hoi An, Vietnam · 64 Delegates",
      quote:
        "From branded airport pickups in Da Nang to our lantern-lit gala dinner overlooking the ocean, every minute felt effortless. Our leadership team called it the finest offsite in company history.",
      rating: 5
    },
    {
      id: 4,
      category: "Family & Honeymoon",
      client: "Dr. Kenneth & Priya Nair",
      location: "Chiang Mai & Koh Samui · Family of 6",
      quote:
        "Travelling with grandparents and two young kids usually feels hectic. Merkara designed a slow-paced route with private pool villas, a dedicated Alphard, and a guide who felt like family.",
      rating: 5
    },
    {
      id: 5,
      category: "Weddings",
      client: "Chloe & Liam Brennan",
      location: "Phu Quoc, Vietnam · 52 Guests",
      quote:
        "They showed us venues we never would have found on our own, handled every legal marriage requirement smoothly, and turned our wedding week into a seamless holiday for everyone invited.",
      rating: 5
    },
    {
      id: 6,
      category: "Family & Honeymoon",
      client: "Tariq & Nadia Al-Mansoor",
      location: "Dubai Stopover + Krabi Honeymoon",
      quote:
        "Stepping off our flight in Dubai to a Maybach transfer before continuing to a private limestone-cliff villa in Krabi made our honeymoon feel curated down to the smallest detail.",
      rating: 5
    }
  ],

  blogPosts: [
    {
      id: "phuket-vs-danang-weddings",
      category: "Destination Weddings",
      readTime: "6 min read",
      date: "November 2026",
      title: "Phuket vs. Da Nang: Choosing Your Coastal Wedding Backdrop",
      excerpt:
        "Comparing dry-season weather windows, cliffside villa buyouts, guest flight connectivity, and floral artistry across Thailand and Central Vietnam.",
      image: "assets/images/hero-wedding.jpg",
      sections: [
        {
          heading: "Seasonality & Golden-Hour Light",
          body: "Phuket shines brightest between November and April, delivering calm Andaman waters and dramatic sunset ceremonies facing west. Da Nang and Hoi An reach peak serenity from February through August, with sunrise light over the East Sea and warm lantern-lit evenings."
        },
        {
          heading: "Guest Logistics & Airport Transfers",
          body: "Phuket International Airport (HKT) offers dense direct routes from the Middle East, Europe, and Singapore. Da Nang (DAD) sits just 25 minutes from top beachfront resorts, allowing Merkara's chauffeur fleet to move wedding parties from tarmac to check-in before cocktail hour begins."
        },
        {
          heading: "Venue Character",
          body: "Choose Phuket or Koh Samui for elevated cliffside private estates with panoramic ocean drops; choose Da Nang or Phu Quoc for architectural beachfront sanctuaries, understated luxury pricing, and heritage town welcome dinners in Hoi An."
        }
      ]
    },
    {
      id: "vip-airport-limo-guide",
      category: "Executive Travel",
      readTime: "5 min read",
      date: "October 2026",
      title: "The VIP Arrival Playbook: Bangkok, Hong Kong, Saigon & Dubai",
      excerpt:
        "How fast-track immigration escorts, live tail-number tracking, and the right vehicle class eliminate friction at Asia and UAE hubs.",
      image: "assets/images/limousine-vip.jpg",
      sections: [
        {
          heading: "Why Flight Tracking Matters More Than Pickup Times",
          body: "Long-haul arrivals into DXB, HKG, or BKK frequently shift gates or clear early. Every Merkara transfer binds directly to live flight telemetry, dispatching your chauffeur to the exact arrival hall exit with a 90-minute complimentary grace buffer."
        },
        {
          heading: "Choosing the Right Cabin by City",
          body: "In Bangkok and Hong Kong, luxury executive MPVs like the Toyota Alphard or Mercedes V-Class offer unmatched legroom and cabin quiet in city traffic. In Dubai and Abu Dhabi, the Mercedes S-Class and Maybach GLS remain the gold standard for boardroom and hotel-porch arrivals."
        }
      ]
    },
    {
      id: "vietnam-corporate-retreat",
      category: "Corporate & MICE",
      readTime: "4 min read",
      date: "September 2026",
      title: "Designing a 60-Person Executive Retreat in Vietnam Without Chaos",
      excerpt:
        "Staggered airport dispatches, culinary team-building in Hoi An, and balancing deep strategy sessions with coastal recovery.",
      image: "assets/images/vietnam-corporate.jpg",
      sections: [
        {
          heading: "The 70/30 Rhythm",
          body: "The highest-rated corporate retreats avoid back-to-back fluorescent conference rooms. We structure mornings for focused leadership workshops overlooking the water, followed by curated afternoon cultural immersions—private river boats, chef-led markets, or championship golf."
        },
        {
          heading: "Single-Invoice Simplicity",
          body: "Finance and People teams shouldn't chase twelve local vendors. Merkara consolidates air-side arrivals, coach and limousine fleets, resort buyouts, AV staging, and gala dining into one transparent corporate itinerary."
        }
      ]
    },
    {
      id: "multi-gen-family-thailand",
      category: "Family & Honeymoon",
      readTime: "5 min read",
      date: "August 2026",
      title: "How to Plan a Multi-Generational Villa Escape in Thailand",
      excerpt:
        "Balancing grandparents' comfort, children's curiosity, and parents' downtime across Chiang Mai and Koh Samui.",
      image: "assets/images/honeymoon-family.jpg",
      sections: [
        {
          heading: "Anchor on a Private Staffed Villa",
          body: "Connecting hotel rooms rarely match the ease of a four- or five-bedroom staffed villa with an in-house chef. Breakfast happens at each generation's own wake-up hour, while a private chauffeur van stays on standby for flexible temple or beach outings."
        }
      ]
    }
  ]
};
