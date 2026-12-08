// Project pages in the Receipts folder, laid out like an App Store listing.
// Every line here has a source; the note beside each project names it.

export interface ProjectPage {
  name: string;
  subtitle: string;
  icon: string;
  url: string;
  urlLabel: string;
  /** Screens captured from the live site, 1280x800. */
  shots: string[];
  about: string;
  built: string[];
  credit?: string;
  accent: string;
}

export const projectPages: Record<string, ProjectPage> = {
  // second-brain memory/project_microbots_live.md; showcase is the page to link (Caleb 12/8)
  microbots: {
    name: "Microbots",
    subtitle: "A swarm that builds shapes, in the browser and on Vision Pro",
    icon: "/assets/icons/microbots-v2.png",
    url: "https://microbots.up.railway.app/showcase.html",
    urlLabel: "microbots.up.railway.app",
    shots: [
      "/assets/projects/microbots/1.jpg",
      "/assets/projects/microbots/2.jpg",
    ],
    about:
      "Thousands of tiny linked bots that snap together into a block, morph into a hand and scatter into a swarm. My take on the microbots from Big Hero 6, built in Three.js.",
    built: [
      "A 22,000 bot showcase where every press of the space bar adds one more",
      "Morphs between shapes, so the same bots become a block, then a hand",
      "A Vision Pro mode through WebXR, with true size bots and pinch and fingertip input",
    ],
    accent: "#3A2A26",
  },
  // second-brain memory/project_parker_manley_site.md
  parkermanley: {
    name: "Parker Manley",
    subtitle: "A film portfolio told as one continuous take",
    icon: "/assets/icons/parker-manley-v2.png",
    url: "https://parker-manley.up.railway.app",
    urlLabel: "parker-manley.up.railway.app",
    shots: [
      "/assets/projects/parkermanley/1.jpg",
      "/assets/projects/parkermanley/2.jpg",
      "/assets/projects/parkermanley/3.jpg",
      "/assets/projects/parkermanley/4.jpg",
    ],
    about:
      "A portfolio for my friend Parker, a USC film student who directs and shoots. Built with him sitting next to me, for the crew leads and professors who'd hire him.",
    built: [
      "One scroll that plays like a film: a ticket in, his desk, a theater, his catalog, an edit bay, then the credits",
      "His films in a streaming style catalog that a new film drops into from one data file",
      "Set Parker up with a kit so he can add a new film on his own",
    ],
    accent: "#D07A45",
  },
  // second-brain memory/project_holy_spirit_prayer_tool.md
  askforthefire: {
    name: "Ask for the Fire",
    subtitle: "A voice guide for asking Jesus for the Holy Spirit",
    icon: "/assets/icons/askforthefire-v2.png",
    url: "https://askforthefire.up.railway.app",
    urlLabel: "askforthefire.up.railway.app",
    shots: [
      "/assets/projects/askforthefire/1.jpg",
      "/assets/projects/askforthefire/2.jpg",
      "/assets/projects/askforthefire/3.jpg",
    ],
    about:
      "You talk out loud with a calm guide as you ask Jesus for the baptism of the Holy Spirit. Built with my mentor Erik Fish, from his teaching.",
    built: [
      "A live voice conversation in the browser, on desktop and iPhone Safari",
      "A flame that reacts to your voice while you pray",
      "A Leader Mode that coaches you through walking a friend through it",
      "Server side session tokens and rate limits, so the voice credits can't run out like the first version's did",
    ],
    accent: "#E8782C",
  },
  // second-brain memory/project_grandpa_call_2026_11_17.md
  crowninstitute: {
    name: "Crown Institute",
    subtitle: "A redesign for my grandpa's school of theology",
    icon: "/assets/icons/crown-institute-v2.png",
    url: "https://crown-institute.up.railway.app",
    urlLabel: "crown-institute.up.railway.app",
    shots: [
      "/assets/projects/crowninstitute/1.jpg",
      "/assets/projects/crowninstitute/2.jpg",
      "/assets/projects/crowninstitute/3.jpg",
    ],
    about:
      "My grandpa, Dr. Stan Newton, runs an online Bible school on the Kingdom and the New Covenant. This is the redesign I built for it.",
    built: [
      "A site that leads with him, his lectures and the books he wrote for the courses",
      "Enroll buttons wired to his existing membership pages, where payment already runs",
      "Kept his live site untouched while he reviews the new one",
    ],
    accent: "#E0A02E",
  },
};
