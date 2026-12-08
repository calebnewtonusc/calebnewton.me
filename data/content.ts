// ─── All content data ───────────────────────────────────────────────────────

export const profile = {
  name: "Caleb Newton",
  tagline: "USC · Jimmy Iovine & Dr. Dre Young Innovation Academy",
  location: "San Marino, CA",
  email: "calebnew@usc.edu",
  photo: "/assets/CalebAtBeachUSCHoodie.jpg",
  photoAlt: "/assets/CalebAtUSC.jpg",
  skills: ["Python", "C++", "CUDA", "TypeScript", "Swift", "SQL"],
  greeting: "What's up bro! I'm Caleb :)",
  aboutGroups: [
    {
      title: "Basics",
      items: [
        { label: "Born", type: "info", detail: "2006" },
        { label: "From", type: "info", detail: "San Marino, California" },
        {
          label: "School",
          type: "info",
          detail: "USC \u00b7 Jimmy Iovine & Dr. Dre Young Innovation Academy",
        },
        { label: "Graduating", type: "info", detail: "2029" },
        {
          label: "Major",
          type: "info",
          detail:
            "Machine Learning Engineering, Entrepreneurship & Product Design",
        },
        { label: "Autistic", type: "toggle-on", detail: "" },
        { label: "Jesus follower", type: "toggle-on", detail: "" },
      ],
    },
    {
      title: "What I am about",
      items: [
        { label: "Tech bro", type: "toggle-on", detail: "" },
        { label: "Tech hater", type: "toggle-on", detail: "" },
        {
          label: "War against the attention economy",
          type: "info",
          detail: "Life mission",
        },
        {
          label: "My weapons in this war",
          type: "info",
          detail: "Leadership, product sense, GTME, SWE, prayer, patience",
        },
        {
          label: "How long this will take",
          type: "info",
          detail: "My whole life",
        },
      ],
    },
    {
      title: "Reaching me",
      items: [
        { label: "Email", type: "info", detail: "calebnew@usc.edu" },
        { label: "Reply time", type: "info", detail: "A day or two" },
        { label: "Reason required", type: "toggle-off", detail: "" },
        { label: "Cold emails from strangers", type: "toggle-on", detail: "" },
      ],
    },
    {
      title: "Where I'm at",
      items: [
        { label: "Starting companies", type: "toggle-on", detail: "" },
        { label: "Community based ventures", type: "toggle-on", detail: "" },
        { label: "Hungry to learn", type: "toggle-on", detail: "" },
        { label: "Growing in my walk with God", type: "toggle-on", detail: "" },
      ],
    },
  ],
};

export const social = {
  github: "https://github.com/calebnewtonusc",
  linkedin: "https://linkedin.com/in/calebnewton-",
  youtube:
    "https://www.youtube.com/playlist?list=PLWhbpQ2inj_p13rmaV6mOdpLu3kTIi8XF",
  spotify: "https://open.spotify.com/user/rbfdtme07mst8eft5f4j8k2ll",
  letterboxd: "https://letterboxd.com/cnewt/",
  rateyourmusic: "https://rateyourmusic.com/~cnewt",
  x: "https://x.com/klubnootuhn",
};

export const experience = [
  {
    id: "firm-foundation",
    title: "Co-Founder",
    company: "Firm Foundation",
    period: "Oct 2026 - Present",
    year: "2026",
    location: "Los Angeles, CA",
    logo: "/assets/logos/firmfoundation.png",
    color: "#2563EB",
    website: "https://firmfoundation.tech",
    description:
      "Church websites that bring guests in, synced to the tools churches already run.",
    achievements: [
      "Gavin and I started this in October, 50/50. Churches spend way too much time fighting their tech, so we build sites that actually bring guests in and plug into the tools they already run. Gavin builds, and I handle pricing, contracts and outbound.",
    ],
    skills: ["Founding", "GTM", "Pricing", "Outbound", "AI Agents"],
    photos: [],
  },
  {
    id: "bma",
    title: "Forward Deployed Engineer",
    company: "Blue Modern Advisory",
    period: "May 2026 - Jul 2026",
    year: "2026",
    location: "New York City, NY",
    logo: "/assets/logos/bluemodern.png",
    color: "#0A66C2",
    website: "https://www.bluemodernadvisory.com/",
    description: "Official Clay & Perplexity partner agency.",
    achievements: [
      "This was my first real GTM job, and I learned outbound by doing it, running Clay and Perplexity for 8 clients at 147,000 emails a month. That turned into $350K+ in pipeline. I was the first intern, so I ended up leading the 4 after me, and five finalists we flew out to SF became the whole next class.",
    ],
    skills: [
      "GTM Engineering",
      "Clay",
      "Perplexity",
      "Outbound",
      "Unit Economics",
      "Product",
      "Recruiting",
    ],
    photos: [],
  },
  {
    id: "nalana",
    title: "GTM Engineer",
    company: "Nalana",
    period: "Feb 2026 - Jun 2026",
    year: "2026",
    location: "Remote",
    logo: "/assets/logos/nalana.jpeg",
    color: "#1a4a2e",
    website: "https://www.nalana.io/",
    description: "Cursor for 3D designers.",
    achievements: [
      "Nalana makes 3D designers way faster, and I got to build its GTM from scratch, from finding people all the way to onboarding them. That turned into 3,200+ prospects, 150+ demos and 40 customers.",
    ],
    skills: ["GTM", "Enrichment", "Outbound", "CRM", "Onboarding", "3D AI"],
    photos: [],
  },
  {
    id: "aina",
    title: "Volumetric AI Engineer",
    company: "AINA Tech",
    period: "Sep 2025 - Dec 2025",
    year: "2025",
    location: "Santa Monica, CA",
    logo: "/assets/icons/aina.png",
    color: "#007AFF",
    website: "https://www.ainatech.ai/",
    description: "Holographic video studio training a 3D LLM.",
    achievements: [
      "AINA captures people in 3D with 75 cameras, and every reconstruction took 72 to 100+ hours that someone had to watch by hand. So I built AlgoRun to run them, and nobody had to babysit them anymore.",
    ],
    skills: [
      "Python",
      "CUDA",
      "GPU Pipelines",
      "Volumetric Capture",
      "FastAPI",
      "React",
    ],
    photos: [
      "/assets/AinatechImages/Ainatechsetup.jpg",
      "/assets/AinatechImages/Ainatechgoats.jpg",
    ],
  },
  {
    id: "caltech",
    title: "Research Assistant",
    company: "Caltech Electrical Engineering Department",
    period: "Aug 2024 - Jun 2025",
    year: "2025",
    location: "Pasadena, CA",
    logo: "/assets/logos/caltech.png",
    color: "#FF6B35",
    website: "https://www.caltech.edu",
    description: "Control theory research under Ph.D. Taylan Kargin.",
    achievements: [
      "Taylan Kargin let me, a high schooler, into his control theory research. I built 18 simulations to stress-test his work on reliable autonomy, and my plots ended up in his 2025 doctoral defense and in front of JPL.",
    ],
    skills: [
      "Python",
      "MATLAB",
      "Control Theory",
      "Simulations",
      "Data Visualization",
    ],
    photos: ["/assets/caltech_research.jpg"],
  },
];

export const education = [
  {
    id: "usc",
    school: "University of Southern California",
    subtitle: "Jimmy Iovine & Dr. Dre Young Innovation Academy",
    degree:
      "B.S. Machine Learning Engineering, Entrepreneurship & Product Design",
    period: "May 2029",
    status: "GPA 4.00/4.00",
    logo: "/assets/logos/usc.png",
    color: "#990000",
    website: "https://iovine-young.usc.edu/",
    description:
      "A door I did not open myself. Seventy students a year, built for people who do not fit one department.",
    highlights: [] as string[],
  },
  {
    id: "smhs",
    school: "San Marino High School",
    subtitle: "",
    degree: "High School Diploma",
    period: "Aug 2021 - Jun 2025",
    status: "1570 SAT",
    logo: "/assets/education/smhs.png",
    color: "#007AFF",
    website: "https://www.sanmarinohs.org/",
    description:
      "Christian Club President (90+ members), Baseball Team Captain.",
    highlights: [
      "Christian Club President (90+ members)",
      "1570 SAT",
      "Baseball Team Captain",
    ],
  },
  {
    id: "huntington",
    school: "Huntington Middle School",
    subtitle: "",
    degree: "The hard years",
    period: "Aug 2018 - Jun 2021",
    status: "Survived",
    logo: null,
    color: "#5856D6",
    website: "https://www.hehms.us/",
    description:
      "Got bullied. Learned early that being the smart kid and being liked were not the same thing.",
    highlights: [
      "Learned who actually shows up",
      "Stopped performing for rooms that were never going to clap",
      "Found the people who liked the real version",
    ],
  },
  {
    id: "carver",
    school: "Carver Elementary School",
    subtitle: "",
    degree: "Peak nerd era",
    period: "Aug 2012 - Jun 2018",
    status: "Unbothered",
    logo: null,
    color: "#34C759",
    website: "https://www.carverschool.us/",
    description:
      "Memorized 200 digits of pi at ten, solved Rubik's cubes, built Lego robotics. No self-consciousness about any of it.",
    highlights: [
      "200 digits of pi, age 10",
      "Rubik's cubes",
      "Lego robotics",
      "Asked why until adults ran out of answers",
    ],
  },
  {
    id: "stjohns",
    school: "St. John's Nursery School",
    subtitle: "Certified juice box connoisseur",
    degree: "Fundamentals of sharing and naptime negotiation",
    period: "Aug 2010 - Jun 2011",
    status: "Graduated with honors",
    logo: "/assets/stjohns.jpg",
    color: "#FF9500",
    website: "https://www.stjohnsnurseryla.com/",
    description:
      "Tested gravity with block towers, raced tricycles, and asked why roughly 47 times a day.",
    highlights: [
      "Block tower construction",
      "Tricycle racing league",
      "Story time enthusiast",
    ],
  },
];

export const health = {
  details: [
    { label: "Height", value: "6 ft 1" },
    { label: "Weight", value: "200 lb" },
    { label: "Overall health", value: "Pretty good" },
  ],
  intro:
    "Freshman year didn't go the way I planned. This is the short version, and mostly it's about where I am now.",
  chapters: [
    {
      id: "leave",
      title: "I had to take a medical leave",
      color: "#5E5CE6",
      quote:
        "Stepping away was the right call, even though it didn't feel like it.",
      body: "My health got bad during freshman year, bad enough that I had to take a medical leave from USC. It was the hardest year of my life, and I'm not gonna pretend it wasn't.\n\nBut I got the help I needed, and I had people who didn't leave, my family, my mentors, and brothers who kept showing up. God didn't leave either.",
    },
    {
      id: "recovery",
      title: "A steady recovery",
      color: "#34C759",
      quote: "Slow and steady, one day at a time.",
      body: "Recovery wasn't one big moment. It was a lot of small ones stacked on top of each other, sleeping on time, getting to the gym, praying, letting people in.\n\nI came back to USC as a sophomore, and I'm in a way better place than I was a year ago. For the first time I'm learning what it actually means to rely on faith instead of just myself.",
    },
    {
      id: "now",
      title: "What's going great",
      color: "#FF9500",
      quote: "I've never known this many people this well.",
      body: "I stopped asking people what their major is and started asking what they're passionate about, and it changed everything. My week is full of meals with people I actually know now.\n\nI'm Co-President of Trojan Tech Solutions, I co-founded Firm Foundation with Gavin. I'm at the gym every morning at 6, I'm part of a weekly devotional with GenCollege, and I meet with a mentor from church every week.",
    },
    {
      id: "dad",
      title: "What my dad said",
      color: "#FF2D55",
      quote:
        "People don't care how much you know, but they know how much you care.",
      body: "My dad told me that when he dropped me off at USC this fall. I used to think I was worth exactly what I knew. Now I think caring is the grounds to know someone, and that's the whole way I'm trying to live this year.",
    },
  ],
  categories: [
    {
      id: "history",
      icon: "history",
      name: "History",
      color: "#FF9500",
      blurb: "What my body used to do",
      items: [
        {
          label: "Baseball",
          value: "On pace for D1",
          detail:
            "I was on pace to pitch Division I as a sophomore, and then my arm gave out. I spent the next year rebuilding my mechanics and never got all of it back. I believe God used that injury to redirect me, and I would not be doing what I am doing now without it. I am grateful for everything pitching taught me, and for everything being a teammate taught me.",
        },
        {
          label: "Other sports I tried",
          value: "Wrestling, football",
          detail:
            "Two years on the wrestling mat, where I won the Grit Award, which tells you roughly how the matches themselves went. One year of football before that.",
        },
      ],
    },
    {
      id: "mental",
      icon: "brain",
      name: "Mental Wellbeing",
      color: "#5E5CE6",
      blurb: "Medical leave and recovery",
      items: [{ label: "Current state", value: "Grateful", detail: "" }],
    },
    {
      id: "sleep",
      icon: "bed",
      name: "Sleep",
      color: "#32ADE6",
      blurb: "10 PM to 5 AM",
      items: [
        {
          label: "College schedule",
          value: "10 PM - 5 AM",
          detail: "Less cooked than I used to be",
        },
        {
          label: "High school schedule",
          value: "8 PM - 3 AM",
          detail: "Knocked out after baseball practice",
        },
        { label: "Naps", value: "Occasional", detail: "" },
        {
          label: "Alarm",
          value: "Waking Up by Kero Kero Bonito",
          detail: "",
        },
      ],
    },
    {
      id: "activity",
      icon: "rings",
      name: "Activity",
      color: "#FA114F",
      blurb: "Recovery over volume",
      items: [
        { label: "Lyons gym", value: "6 AM daily", detail: "" },
        {
          label: "Hiking",
          value: "Still going",
          detail: "Anywhere with elevation",
        },
        {
          label: "WHOOP",
          value: "Worn",
          detail: "Recovery score is the only metric I trust",
        },
      ],
    },
  ],
};

export const personalSettings = [
  {
    section: "Family",
    icon: "family",
    items: [
      { label: "Trojan dad", type: "toggle-on", detail: "" },
      { label: "Bruin mom", type: "toggle-on", detail: "" },
      {
        label: "Siblings",
        type: "info",
        detail: "Two younger sisters and a younger brother",
      },
      {
        label: "At their games and shows",
        type: "toggle-on",
        detail: "",
      },
      {
        label: "Heritage",
        type: "info",
        detail: "Half Filipino and half White",
      },
      {
        label: "Sunday night family dinner",
        type: "toggle-on",
        detail: "",
      },
    ],
  },
  {
    section: "Screen Time",
    icon: "screentime",
    items: [
      {
        label: "Screen Time Reduction League",
        type: "info",
        detail: "Started one in high school",
      },
      {
        label: "App limits",
        type: "toggle-on",
        detail: "",
      },
      {
        label: "Social media",
        type: "toggle-off",
        detail: "",
      },
      {
        label: "Safari",
        type: "toggle-off",
        detail: "",
      },
      {
        label: "Notifications",
        type: "toggle-off",
        detail: "",
      },
      {
        label: "Phone in another room",
        type: "toggle-on",
        detail: "",
      },
      {
        label: "Doomscrolling",
        type: "toggle-off",
        detail: "",
      },
    ],
  },
  {
    section: "Faith & Identity",
    icon: "faith",
    items: [
      { label: "Jesus", type: "info", detail: "My firm foundation" },
      {
        label: "Talking to God",
        type: "info",
        detail: "Constantly",
      },
      {
        label: "Psalm 1:3",
        type: "info",
        detail:
          "Like a tree planted by water, whose delight is in the law of the Lord",
      },
      {
        label: "Genesis 32:26",
        type: "info",
        detail: "I will not let you go unless you bless me",
      },
      {
        label: "Praying in tongues",
        type: "info",
        detail: "1 Corinthians 14:15",
      },
      {
        label: "Spiritual gifts",
        type: "info",
        detail: "1 Corinthians 12",
      },
      { label: "Church", type: "info", detail: "GenCollege Christians at USC" },
      {
        label: "In the Word",
        type: "toggle-on",
        detail: "",
      },
      { label: "Sunday mornings", type: "toggle-on", detail: "" },
    ],
  },
  {
    section: "Interests",
    icon: "film",
    items: [
      {
        label: "Unconventional icebreakers",
        type: "toggle-on",
        detail: "",
      },
      {
        label: "Board games",
        type: "toggle-on",
        detail: "",
      },
      { label: "Beatboxing", type: "toggle-on", detail: "" },
      { label: "Guitar", type: "toggle-on", detail: "" },
      { label: "Vinyl records", type: "toggle-on", detail: "" },
      { label: "Thrifting", type: "toggle-on", detail: "" },
      { label: "Improv", type: "toggle-on", detail: "" },
      { label: "Hiking", type: "toggle-on", detail: "" },
      { label: "Concerts", type: "toggle-on", detail: "" },
      {
        label: "Dodger games",
        type: "toggle-on",
        detail: "",
      },
      {
        label: "Favorite films",
        type: "info",
        detail: "Peanut Butter Falcon, Inception, Dumb and Dumber, Cars 2",
      },
      {
        label: "Favorite books",
        type: "info",
        detail: "The Great Divorce by C.S. Lewis, and Hug",
      },
    ],
  },
  {
    section: "About This Device",
    icon: "device",
    items: [
      { label: "Personality", type: "info", detail: "ENTJ-A" },
      { label: "Battery", type: "info", detail: "Nature and coffee" },
      {
        label: "Asking why",
        type: "toggle-on",
        detail: "",
      },
      {
        label: "Small talk",
        type: "toggle-off",
        detail: "",
      },
      {
        label: "Big talk",
        type: "toggle-on",
        detail: "",
      },
      {
        label: "Preferred input",
        type: "info",
        detail: "Direct. Hedged feedback is worse than none",
      },
      {
        label: "Do not disturb",
        type: "info",
        detail: "10 PM to 5 AM, and Sunday mornings",
      },
      {
        label: "Known issues",
        type: "info",
        detail: "Changed direction 43 times in one year. I counted",
      },
      {
        label: "Favorite question",
        type: "info",
        detail: "Is your mind more like a tower or a river?",
      },
    ],
  },
];

export const photos = [
  {
    src: "/assets/everything_night_crowd.jpg",
    caption:
      "Everything Night. 200+ students from 20+ Christian clubs, one room",
    date: "Senior year",
    location: "San Gabriel Valley, CA",
    rotation: 2,
  },
  {
    src: "/assets/everything_night_band.jpg",
    caption: "Live worship band at Everything Night",
    date: "Senior year",
    location: "San Gabriel Valley, CA",
    rotation: -2,
  },
  {
    src: "/assets/dominican_republic.jpg",
    caption: "Running baseball clinics in Jarabacoa, Dominican Republic",
    date: "July 2022",
    location: "Jarabacoa, Dominican Republic",
    rotation: 1.5,
  },
  {
    src: "/assets/vinyl_collection.jpg",
    caption: "Vinyl collection growing (Stevie to The Strokes)",
    date: "Ongoing",
    location: "Los Angeles, CA",
    rotation: -3,
  },
  {
    src: "/assets/baseball_pitching.jpg",
    caption: "Pitched in high school, loved the competition and strategy",
    date: "May 2025",
    location: "San Marino, CA",
    rotation: 2,
  },
  {
    src: "/assets/baseball_with_family.jpg",
    caption: "I have 3 younger siblings",
    date: "Ongoing",
    location: "San Marino, CA",
    rotation: -1.5,
  },
  {
    src: "/assets/hike.jpg",
    caption: "Hikes above the Hollywood sign",
    date: "November 2024",
    location: "Hollywood, CA",
    rotation: 3,
  },
  {
    src: "/assets/board_game.jpg",
    caption: "Board game nights with friends",
    date: "Ongoing",
    location: "Los Angeles, CA",
    rotation: -2,
  },
  {
    src: "/assets/concert.jpg",
    caption: "Concert nights with friends",
    date: "Ongoing",
    location: "Los Angeles, CA",
    rotation: -2.5,
  },
  {
    src: "/assets/guitar.jpg",
    caption: "Bought a guitar, learning worship songs",
    date: "December 2025",
    location: "Los Angeles, CA",
    rotation: 2,
  },
  {
    src: "/assets/premed_friends.jpg",
    caption:
      "Premed friends at dinner, one of the few times we're not studying lol",
    date: "Fall 2025",
    location: "Los Angeles, CA",
    rotation: -1,
  },
];

export const organizations = [
  {
    id: "usctts",
    name: "Trojan Tech Solutions",
    shortName: "TTS",
    role: "Co-President",
    period: "Aug 2025 - Present",
    logo: "/assets/logos/tts-a15.png",
    color: "#990000",
    description:
      "USC's AI implementation and go-to-market lab, rebuilt from zero with a team I'm really proud of.",
    achievements: [
      "Matthew Kim handed TTS to Tyler Larsen and me after it'd sat empty for over a year. Our cabinet of 10 did the real work, each of them pulling in people from their own major, and we got to 30+ members in 3 months.",
    ],
    photos: [] as string[],
    link: "https://usctts.com",
    category: "Leadership",
  },
  {
    id: "echo-ai",
    name: "Echo AI",
    shortName: "Echo AI",
    role: "Co-Founder",
    period: "Jan 2026 - May 2026",
    logo: "/assets/logos/echo.jpg",
    color: "#5856D6",
    description: "Assistive AI & wearable technology, Los Angeles, CA.",
    achievements: [
      "We built an EMG wearable that turns ASL into speech, and turns spoken replies back into text. We collected our own 1,900 samples to train the gesture recognition, and it won the Marshall AI Summit.",
    ],
    photos: [] as string[],
    link: "",
    category: "Leadership",
  },
  {
    id: "sgvccc",
    name: "San Gabriel Valley Christian Club Collective",
    shortName: "SGV CCC",
    role: "Founder",
    period: "Nov 2024 - Jun 2025",
    logo: "/assets/logos/sgvchristiancc.png",
    color: "#34C759",
    description:
      "A coalition of 20+ high school Christian clubs across the San Gabriel Valley, Pasadena, CA.",
    achievements: [
      "Christian clubs across the San Gabriel Valley were all small and none of them knew each other, so I cold-called schools until 20 of them agreed to stop running separately. It all built up to Everything Night, where 200+ students from schools that had never been in one room came for worship, breakouts, dinner and dodgeball. It's still the best thing I've been part of.",
      "I ran ACTS at my school alongside it and grew it past 90 members. Fifteen people applied for leadership at once, so I built the team around Ephesians 4:11 and learned to let other people carry what I couldn't.",
    ],
    photos: [
      "/assets/everything_night_main.jpg",
      "/assets/everything_night_poster.jpg",
      "/assets/everything_night_band.jpg",
      "/assets/everything_night_crowd.jpg",
      "/assets/everything_night_dinner.jpg",
      "/assets/everything_night_dodgeball.jpg",
      "/assets/everything_night_picnic.jpg",
      "/assets/everythingnightplanning.jpg",
      "/assets/chosen_team.jpg",
      "/assets/chosen_crowd.jpg",
      "/assets/chosen_dab.jpg",
    ],
    link: "",
    category: "Leadership",
  },
  {
    id: "okb-hope",
    name: "The OKB Hope Foundation",
    shortName: "OKB Hope",
    role: "Strategy & Development Consultant",
    period: "May 2026 - Jul 2026",
    logo: "/assets/logos/okb.png",
    color: "#FF9500",
    description: "Youth development nonprofit, remote.",
    achievements: [
      "I helped a youth development nonprofit go after corporate partners. I found 700+ decision-makers and put together partnership proposals for companies like Ford, Toyota and Samsung.",
    ],
    photos: [] as string[],
    link: "",
    category: "Volunteering",
  },
  {
    id: "youth-baseball",
    name: "Youth Baseball & Community Service",
    shortName: "Youth Baseball",
    role: "Coach, Mission Team Member & Ambassador",
    period: "Jan 2022 - May 2025",
    logo: "/assets/logos/littleleaguechallenger.jpeg",
    color: "#34C759",
    description: "Pasadena, CA and Jarabacoa, Dominican Republic.",
    achievements: [
      "I coached Little League Challenger, the division for kids with disabilities, for three years, and it reminded me baseball's supposed to be fun. In 2022 I ran clinics in Jarabacoa, Dominican Republic, on a field cut out of a junkyard with the most joyful kids I've ever met. So when I got home I ran an equipment drive with Turn Two for Youth to get gear to players who needed it.",
    ],
    photos: ["/assets/dominican_republic.jpg"],
    link: "",
    category: "Volunteering",
  },
  {
    id: "scoutfitters",
    name: "SC Outfitters",
    shortName: "SCO",
    role: "Member",
    period: "2025 - Present",
    logo: "/assets/logos/scoutfitters.png",
    color: "#34C759",
    description: "USC's hiking and outdoors club.",
    achievements: [] as string[],
    photos: [] as string[],
    link: "https://www.scoutfitters.org/",
    category: "Involvements",
  },
  {
    id: "gencollege",
    name: "GenCollege Christians",
    shortName: "GenCollege",
    role: "Member",
    period: "Current",
    logo: "/assets/logos/gencollege.jpg",
    color: "#5856D6",
    description: "Generations LA's college ministry at USC.",
    achievements: [
      "I'm in a weekly devotional through GenCollege every Tuesday, and it's a big part of how I stay grounded at USC.",
    ] as string[],
    photos: [] as string[],
    link: "https://www.generationsla.org/collegeministryusc",
    category: "Involvements",
  },
  {
    id: "troy-philippines",
    name: "Troy Philippines",
    shortName: "Troy PH",
    role: "Member",
    period: "Current",
    logo: "/assets/logos/troyphi.png",
    color: "#0038A8",
    description: "USC Filipino student organization.",
    achievements: [] as string[],
    photos: [] as string[],
    link: "https://www.troyphi.org/",
    category: "Involvements",
  },
  {
    id: "flavors",
    name: "Flavors Food Culture",
    shortName: "Flavors",
    role: "Member",
    period: "Current",
    logo: "/assets/logos/uscflavors.png",
    color: "#FF9500",
    description: "USC food culture club.",
    achievements: [] as string[],
    photos: [] as string[],
    link: "https://www.uscflavors.com/",
    category: "Involvements",
  },
  {
    id: "boardgames",
    name: "SC Board Games",
    shortName: "SC Board Games",
    role: "Member",
    period: "Current",
    logo: "/assets/logos/trojanboardgames.png",
    color: "#990000",
    description: "USC board game club.",
    achievements: [] as string[],
    photos: [] as string[],
    link: "https://www.instagram.com/trojanboardgames/",
    category: "Involvements",
  },
  {
    id: "maai",
    name: "Marshall AI Biotech",
    shortName: "MAAI",
    role: "Biotech Team",
    period: "Current",
    logo: "/assets/logos/maai.png",
    color: "#FF6B35",
    description:
      "USC Marshall AI association, biotech department. AI applications in life sciences.",
    achievements: [] as string[],
    photos: [] as string[],
    link: "https://www.uscmaia.com/",
    category: "Involvements",
  },
];

export const musicTaste = [
  { label: "Favorite artist", value: "Stevie Wonder" },
  { label: "Genres", value: "Jazz · Hip-Hop · Gospel · R&B · Indie" },
  { label: "Guilty pleasure", value: "Electro sleaze" },
  { label: "Live shows", value: "As many as I can get to" },
  { label: "RateYourMusic", value: "~cnewt" },
];

export const mentors = [
  {
    id: "nick-boyer",
    name: "Nick Boyer",
    role: "Spiritual mentor",
    color: "#007AFF",
    gratitude:
      "One of the people I am most grateful for, and one of the reasons I did not go through last year alone.",
    link: "",
    linkLabel: "",
  },
  {
    id: "erik-fish",
    name: "Erik Fish",
    role: "Spiritual mentor",
    color: "#FF9500",
    gratitude:
      "Thirty years of mentoring leaders and multiplying movements, and he still made room for me when I had nowhere else to be. Most of what I believe about calling I got from watching him work.",
    link: "https://erikfish.com",
    linkLabel: "erikfish.com",
  },
  {
    id: "sagar-tiwari",
    name: "Sagar Tiwari",
    role: "Professional mentor",
    color: "#F59E0B",
    gratitude:
      "Handed me real responsibility long before I had done anything to earn it, then expected me to rise to it. Most of what I know about building for actual users, I learned standing next to him.",
    link: "",
    linkLabel: "",
  },
  {
    id: "joel-george",
    name: "Joel George",
    role: "Spiritual mentor",
    color: "#5856D6",
    gratitude:
      "Has walked with me through the parts of my life that never make it onto a resume.",
    link: "",
    linkLabel: "",
  },
  {
    id: "duncan-inganji",
    name: "Duncan Inganji",
    role: "Spiritual mentor",
    color: "#34C759",
    gratitude:
      "Asks the question underneath the question, and waits for the honest answer.",
    link: "",
    linkLabel: "",
  },
  {
    id: "lorenzo-ametrano",
    name: "Lorenzo Ametrano",
    role: "IYA mentor",
    color: "#AF52DE",
    gratitude:
      "When I insisted I was not a design kid or a tech kid or a business kid, he told me to keep saying leadership. That one word gave me somewhere to stand.",
    link: "",
    linkLabel: "",
  },
  {
    id: "jet-jadeja",
    name: "Jet Jadeja",
    role: "IYA mentor",
    color: "#0A84FF",
    gratitude:
      "Someone whose way of building taught me a lot, and who quietly raised my sense of what was possible.",
    link: "",
    linkLabel: "",
  },
  {
    id: "daniel-murakami",
    name: "Daniel Murakami",
    role: "Spiritual mentor",
    color: "#30B0C7",
    gratitude:
      "An architect who has been a steady older-brother presence through the years I needed one most.",
    link: "",
    linkLabel: "",
  },
  {
    id: "josh-patingo",
    name: "Josh Patingo",
    role: "Spiritual mentor",
    color: "#FF3B30",
    gratitude:
      "Walked through last year with me when it would have been easier not to, and I don't take that lightly.",
    link: "",
    linkLabel: "",
  },
];

export const music = {
  currentlyPlaying: {
    title: "Praise",
    artist: "Various Artists",
    spotifyEmbed:
      "https://open.spotify.com/embed/track/7Ee6XgP8EHKDhTMYLIndu9?utm_source=generator",
  },
  favoriteNewAlbums: [
    {
      artist: "Little Simz",
      album: "Drop 7",
      embedUrl:
        "https://open.spotify.com/embed/album/4nOym5RKE8Opauf3rMxPAW?utm_source=generator",
    },
    {
      artist: "The Hellp",
      album: "Latest",
      embedUrl:
        "https://open.spotify.com/embed/album/7r0oaJO4WR0KLgg1rZu6kg?utm_source=generator",
    },
    {
      artist: "Will Reagan",
      album: "Latest",
      embedUrl:
        "https://open.spotify.com/embed/album/06BotF7CerCXpcm5Km2uX7?utm_source=generator",
    },
    {
      artist: "Quadeca",
      album: "From Bird's Eye View",
      embedUrl:
        "https://open.spotify.com/embed/album/6o6VAIetIFOsaOa0qt7w9u?utm_source=generator",
    },
  ],
  favoriteOldAlbums: [
    {
      artist: "Stevie Wonder",
      album: "Songs in the Key of Life",
      embedUrl:
        "https://open.spotify.com/embed/album/6YUCc2RiXcEKS9ibuZxjt0?utm_source=generator",
    },
    {
      artist: "Parliament",
      album: "Mothership Connection",
      embedUrl:
        "https://open.spotify.com/embed/album/4q1HNSka8CzuLvC8ydcsD2?utm_source=generator",
    },
    {
      artist: "Lauryn Hill",
      album: "The Miseducation of Lauryn Hill",
      embedUrl:
        "https://open.spotify.com/embed/album/1BZoqf8Zje5nGdwZhOjAtD?utm_source=generator",
    },
    {
      artist: "John Coltrane",
      album: "A Love Supreme",
      embedUrl:
        "https://open.spotify.com/embed/album/3JRgE1OqN7A8wrYqFxDfJO?utm_source=generator",
    },
  ],
};

// ─── App Definitions ─────────────────────────────────────────────────────────

export type AppId =
  | "work"
  | "health"
  | "projects"
  | "education"
  | "files"
  | "photos"
  | "contact"
  | "settings"
  | "youtube"
  | "github"
  | "linkedin"
  | "spotify"
  | "letterboxd"
  | "rateyourmusic"
  | "x"
  | "substack"
  | "calebgpt"
  | "bible"
  | "mentors"
  | "calendar"
  | "kyber"
  | "soundcheck"
  | "receipts"
  | "taste"
  | "microbots"
  | "parkermanley"
  | "askforthefire"
  | "crowninstitute"
  | "firmfoundation";

export interface AppDef {
  id: AppId;
  name: string;
  emoji: string;
  icon?: string;
  gradient: [string, string];
  external?: string;
  /** A page on this site that opens in the same tab instead of an app window. */
  route?: string;
  /** A home screen folder: tapping it opens these apps instead of a window. */
  folder?: AppId[];
  /** Shown mid-update like iOS: dimmed with a progress pie, and a tap only
   *  brings up this alert. Nothing else on the site links into the app. */
  updating?: { title: string; message: string };
}

export const apps: AppDef[] = [
  {
    id: "settings",
    name: "About",
    emoji: "S",
    icon: "/assets/icons/settingsapp.png",
    gradient: ["#8E8E93", "#636366"],
  },
  {
    id: "health",
    name: "Health",
    emoji: "H",
    icon: "/assets/icons/healthapp.png",
    gradient: ["#FF2D55", "#FF375F"],
    updating: {
      title: "Health is updating",
      message: "Some of it isn't ready to be seen yet.",
    },
  },
  {
    id: "work",
    name: "Work",
    emoji: "W",
    icon: "/assets/icons/googledocs.png",
    gradient: ["#4285F4", "#2962FF"],
    updating: {
      title: "Work is updating",
      message: "It used to read like a resume. Not anymore.",
    },
  },
  {
    id: "receipts",
    name: "Shipped",
    emoji: "R",
    gradient: ["#3A3A3C", "#1C1C1E"],
    folder: [
      "kyber",
      "soundcheck",
      "microbots",
      "parkermanley",
      "askforthefire",
      "crowninstitute",
      "projects",
    ],
  },
  {
    id: "projects",
    name: "Ideas",
    emoji: "I",
    icon: "/assets/icons/ideas.png",
    gradient: ["#FF9500", "#FF5E00"],
    external: "https://calebsideas.com/",
  },
  {
    id: "education",
    name: "Education",
    emoji: "E",
    icon: "/assets/icons/notes.png",
    gradient: ["#FF3B30", "#C0392B"],
  },
  {
    id: "files",
    name: "Organizations",
    emoji: "F",
    icon: "/assets/icons/organizations.png",
    gradient: ["#007AFF", "#5AC8FA"],
    updating: {
      title: "Organizations is updating",
      message: "Not everything here made the cut.",
    },
  },
  {
    id: "photos",
    name: "Photos",
    emoji: "P",
    icon: "/assets/icons/photos.webp",
    gradient: ["#34C759", "#248A3D"],
    updating: {
      title: "Photos is updating",
      message: "Still developing.",
    },
  },
  {
    id: "contact",
    name: "Mail",
    emoji: "C",
    icon: "/assets/icons/mailapp.png",
    gradient: ["#5AC8FA", "#007AFF"],
  },
  {
    id: "spotify",
    name: "Spotify",
    emoji: "S",
    icon: "/assets/icons/spotify.png",
    gradient: ["#1DB954", "#157A37"],
    updating: {
      title: "Spotify is updating",
      message: "The queue is being reshuffled.",
    },
  },
  {
    id: "mentors",
    name: "Mentors",
    emoji: "M",
    icon: "/assets/icons/mentors.png",
    gradient: ["#FF9500", "#FF3B30"],
    updating: {
      title: "Mentors is updating",
      message: "A few names are being added.",
    },
  },
  {
    id: "bible",
    name: "Bible",
    emoji: "B",
    icon: "/assets/icons/bibleapp.png",
    gradient: ["#D4A017", "#A0770F"],
  },
  {
    id: "calebgpt",
    name: "CalebGPT",
    emoji: "C",
    icon: "/assets/icons/chatgpt.png",
    gradient: ["#10A37F", "#1A7F64"],
    updating: {
      title: "CalebGPT is updating",
      message: "It knew too much. Retraining.",
    },
  },
  {
    id: "youtube",
    name: "YouTube",
    emoji: "Y",
    icon: "/assets/icons/youtubeapplogo.png",
    gradient: ["#FF0000", "#C0392B"],
    external: "https://www.youtube.com/@caleebnewtown",
  },
  {
    id: "github",
    name: "GitHub",
    emoji: "G",
    icon: "/assets/icons/github.webp",
    gradient: ["#24292E", "#000000"],
    external: "https://github.com/calebnewtonusc",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    emoji: "L",
    icon: "/assets/icons/linkedin.jpg",
    gradient: ["#0A66C2", "#004182"],
    external: "https://linkedin.com/in/calebnewton-",
  },
  {
    id: "letterboxd",
    name: "Letterboxd",
    emoji: "L",
    icon: "/assets/icons/letterboxd.png",
    gradient: ["#FF8000", "#E55C00"],
    external: "https://letterboxd.com/cnewt/",
  },
  {
    id: "rateyourmusic",
    name: "RYM",
    emoji: "R",
    icon: "/assets/icons/rym.png",
    gradient: ["#ED1C24", "#A8001B"],
    external: "https://rateyourmusic.com/~cnewt",
  },
  {
    id: "x",
    name: "X",
    emoji: "X",
    icon: "/assets/icons/x.jpg",
    gradient: ["#000000", "#14171A"],
    external: "https://x.com/klubnootuhn",
  },
  {
    id: "substack",
    name: "Substack",
    emoji: "S",
    icon: "/assets/icons/substack.png",
    gradient: ["#FF6719", "#E05C0A"],
    external: "https://substack.com/@calebnewton",
  },
  {
    id: "calendar",
    name: "Calendar",
    emoji: "C",
    icon: "/assets/icons/calendar_ios.png",
    gradient: ["#FF3B30", "#FF2D55"],
    external: "https://calendly.com/calebnew-usc/30min",
  },
  {
    id: "kyber",
    name: "Kyber",
    emoji: "K",
    icon: "/assets/icons/kyber.png",
    gradient: ["#0A84FF", "#0040DD"],
  },
  {
    id: "soundcheck",
    name: "SoundCheck",
    emoji: "S",
    icon: "/assets/icons/soundcheck.png",
    gradient: ["#1DB954", "#121212"],
  },
  {
    id: "microbots",
    name: "Microbots",
    emoji: "M",
    icon: "/assets/icons/microbots-v2.png",
    gradient: ["#3A2A26", "#1C1C1E"],
  },
  {
    id: "parkermanley",
    name: "Parker Manley",
    emoji: "P",
    icon: "/assets/icons/parker-manley-v2.png",
    gradient: ["#12110E", "#D07A45"],
  },
  {
    id: "askforthefire",
    name: "Ask for the Fire",
    emoji: "F",
    icon: "/assets/icons/askforthefire-v2.png",
    gradient: ["#0C0806", "#E8782C"],
  },
  {
    id: "crowninstitute",
    name: "Crown Institute",
    emoji: "C",
    icon: "/assets/icons/crown-institute-v2.png",
    gradient: ["#14213D", "#E0A02E"],
  },
  {
    id: "firmfoundation",
    name: "Firm Foundation",
    emoji: "F",
    icon: "/assets/logos/firmfoundation.png",
    gradient: ["#EEEAE3", "#2347D6"],
    external: "https://firmfoundation.tech/watch",
  },
  {
    id: "taste",
    name: "Taste",
    emoji: "T",
    gradient: ["#3A3A3C", "#1C1C1E"],
    folder: ["rateyourmusic", "letterboxd", "substack"],
  },
];

/** Apps that live inside a home screen folder, never on the grid itself. */
export const folderedApps: AppId[] = apps.flatMap((a) => a.folder ?? []);

// The dock holds the overflow: on a phone the grid shows two icons a row and
// does not scroll, so a 15th grid icon pushed RYM under the dock at 390x844.
// Folders keep it under that: Shipped (the things Caleb built) takes Ideas'
// old grid slot and Taste (RYM, Letterboxd, Substack) sits in the dock. The
// overhaul widget takes four cells, so the grid holds 12 icons beside it.
export const dockApps: AppId[] = [
  "firmfoundation",
  "calendar",
  "linkedin",
  "github",
  "taste",
  "youtube",
  "x",
];

// ─── Notification Center ─────────────────────────────────────────────────────
// Every line here has to be true. A notification that oversells is worse than
// no notification, and this is the first thing a stranger reads.

export interface NotificationDef {
  id: string;
  app: AppId;
  title: string;
  body: string;
  /** Minutes before the page was opened. Rendered as "now", "12m ago", "2h ago". */
  minutesAgo: number;
}

export const notifications: NotificationDef[] = [
  {
    id: "gpt-ask",
    app: "calebgpt",
    title: "Ask me anything about Caleb",
    body: "I have read everything on this iPad. Start with Firm Foundation, the church work he and Gavin are building.",
    minutesAgo: 0,
  },
  {
    id: "work-now",
    app: "work",
    title: `${experience[0].title}, ${experience[0].company}`,
    body: `${experience[0].period}. ${experience[0].description}`,
    minutesAgo: 14,
  },
  {
    id: "work-prev",
    app: "work",
    title: `${organizations[0].role}, ${organizations[0].name}`,
    body: organizations[0].achievements[0],
    minutesAgo: 51,
  },
  {
    id: "mail-open",
    app: "contact",
    title: profile.email,
    body: "Cold emails from strangers are on. No reason required.",
    minutesAgo: 3,
  },
  {
    id: "mail-reply",
    app: "contact",
    title: "Reply time",
    body: "A day or two, honestly. He does write back.",
    minutesAgo: 47,
  },
  {
    id: "bible-verse",
    app: "bible",
    title: "1 Thessalonians 5:17",
    body: "pray without ceasing,",
    minutesAgo: 19,
  },
  {
    id: "spotify-now",
    app: "spotify",
    title: "Now Playing",
    body: `${music.currentlyPlaying.title} · ${music.currentlyPlaying.artist}`,
    minutesAgo: 5,
  },
  {
    id: "calendar-30",
    app: "calendar",
    title: "Thirty minutes, whenever",
    body: "He keeps a Calendly open. Take it if you want to talk about any of this.",
    minutesAgo: 92,
  },
];

// ─── Lock Screen ─────────────────────────────────────────────────────────────
// The first thing anyone sees, before they tap. Same rule as the Notification
// Center: every line has to be true and sourced, because a stranger reads
// these before they have any reason to trust the rest.

export interface LockNotificationDef {
  id: string;
  app: AppId;
  title: string;
  body: string;
  when: string;
}

export const lockNotifications: LockNotificationDef[] = [
  {
    id: "lock-ff",
    app: "work",
    title: "Firm Foundation",
    body: "Gavin and I build church websites so every guest can plan a visit, join a group or serve.",
    when: "now",
  },
  {
    id: "lock-tts",
    app: "files",
    title: "Trojan Tech Solutions",
    body: "Tyler and I took it over dormant. Our cabinet of 10 did the real recruiting, and we hit 30+ members in 3 months.",
    when: "12m ago",
  },
  {
    id: "lock-everything-night",
    app: "photos",
    title: "Everything Night",
    body: "This photo. 200+ students from 20+ Christian clubs that had never been in one room. Still the best night I've been part of.",
    when: "1h ago",
  },
];
