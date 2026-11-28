import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

// ACAD 185 A28: one long-scroll page on the semester project, Kyber.
// Every number and quote here comes from the team's own record. Stats are from
// kyber-landing.up.railway.app/api/stats on 2026-11-28 with Luke and Angie's
// own test visit and reservation removed: 67 visitors and 18 reservations raw,
// 65 and 16 counted. Quotes are from the team's A29 deck; interviewees are
// first names only.

export const metadata: Metadata = {
  title: "Kyber | Caleb Newton",
  description:
    "Kyber, an iMessage app that splits the bill right in the group chat. My ACAD 185 semester project at the USC Iovine and Young Academy, and what I built for it.",
  openGraph: {
    title: "Kyber | Caleb Newton",
    description:
      "An iMessage app that splits the bill right in the group chat. 65 visitors, 16 reservations, 24.6% conversion.",
    url: "https://calebnewton.me/kyber",
    siteName: "Caleb Newton",
    type: "article",
  },
};

const LANDING_URL = "https://kyber-landing.up.railway.app";

const TEAM = [
  "Angie Guetta",
  "Luke Borkowski",
  "Joseph Edwards",
  "Caleb Newton",
];

const BIG_BEAR_CHAT: { from: "me" | "them"; text: string }[] = [
  { from: "me", text: "cabin's $1,200 for the weekend, I'll book it" },
  { from: "them", text: "IM SO DOWN" },
  { from: "them", text: "venmo you later!!" },
  { from: "me", text: "ok who's actually sending money" },
];

const STORYBOARD = [
  {
    src: "/assets/kyber/story-drawer.webp",
    w: 900,
    h: 838,
    step: "Open it from the app drawer",
    caption:
      "Kyber sits right next to GamePigeon. The card drops into the thread the way a game would.",
    alt: "iMessage thread called Maya's bday with an 8 Ball Pool card, a Kyber card that says tap to claim your items, and an app drawer with Kyber next to GamePigeon",
  },
  {
    src: "/assets/kyber/story-tap.webp",
    w: 900,
    h: 959,
    step: "Tap what you had",
    caption:
      "Everyone taps their own food. Shared plates split by however many people tapped them.",
    alt: "Kyber card titled Tap what you had, listing spicy ramen claimed by you, a caesar salad claimed by Priya, and gyoza and Maya's dinner each split four ways",
  },
  {
    src: "/assets/kyber/story-pay.webp",
    w: 900,
    h: 593,
    step: "Tapping pays",
    caption:
      "Your part is already added up. One Apple Pay confirm and you're done.",
    alt: "Kyber card showing your part as ramen plus a quarter of the gyoza plus a quarter of Maya's dinner, with a Pay with Apple Pay button",
  },
  {
    src: "/assets/kyber/story-settled.webp",
    w: 900,
    h: 718,
    step: "Settled at the table",
    caption:
      "Everyone's paid before they leave the restaurant, so nobody chases anybody.",
    alt: "Kyber card reading 4 of 4 paid, settled, followed by messages saying best bday ever ty guys and dessert next week",
  },
];

const ADS = [
  {
    src: "/assets/kyber/ad-1.webp",
    alt: "Facebook ad with a salad next to a ribeye and the headline Don't pay for your friend's steak",
  },
  {
    src: "/assets/kyber/ad-2.webp",
    alt: "Facebook ad with a shared dinner table, one salad circled in blue, and the headline Pay for what you ate",
  },
  {
    src: "/assets/kyber/ad-3.webp",
    alt: "Facebook ad with fries next to omakase sushi and the headline Your fries aren't their omakase",
  },
];

const ROLE = [
  {
    title: "Built and shipped the live landing page",
    tag: "A22",
    body: "Visit tracking, a tagged link for every channel, a stats endpoint, and the reservation form. Every number on this page comes out of it.",
  },
  {
    title: "Ads Leader",
    tag: "A26",
    body: "Set up Meta Ads Manager with Professor Swain, then made the v1 and v2 ad creative.",
  },
  {
    title: "Hero's Journey deck",
    tag: "A20",
    body: "Built v1, 19 slides, and the v3 frames from Swain's 1:1 notes. The storyboard on this page is from it.",
  },
  {
    title: "Funnel worksheet and landing mockup",
    tag: "A19 · A21",
    body: "Led the funnel worksheet, then built the landing page mockup before any code existed.",
  },
  {
    title: "Zero budget traffic report",
    tag: "A27",
    body: "Wrote up where our free traffic came from and what it turned into.",
  },
  {
    title: "Launch deck conversion and ad slides",
    tag: "A31",
    body: "Made the slides that show the funnel numbers and the ads.",
  },
  {
    title: "Set up the Mom Test outreach",
    tag: "A8",
    body: "Set up the outreach for our customer discovery interviews.",
  },
  {
    title: "Set up the live interview",
    tag: "A30",
    body: "Set up the Resonant AI interviews: the agent, the question set and the tracker.",
  },
];

function Part({
  n,
  children,
  light = false,
}: {
  n: number;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`mb-5 text-[14px] font-medium ${light ? "text-[#0a6fd6]" : "text-[#64aaff]"}`}
    >
      Part {n}{" "}
      <span className={light ? "text-black/30" : "text-white/30"}>/</span>{" "}
      <span className={light ? "text-black/55" : "text-white/55"}>
        {children}
      </span>
    </p>
  );
}

function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-16 ${className}`}>
      <div className="mx-auto w-full max-w-[1040px] px-4 py-16 sm:px-8 sm:py-24">
        {children}
      </div>
    </section>
  );
}

function Quote({ text, who }: { text: string; who: string }) {
  return (
    <figure className="rounded-[22px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
      <blockquote className="text-[20px] font-medium leading-snug tracking-[-0.01em] text-white sm:text-[24px]">
        &ldquo;{text}&rdquo;
      </blockquote>
      <figcaption className="mt-4 text-[14px] text-white/55">{who}</figcaption>
    </figure>
  );
}

const h2 =
  "text-[32px] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[46px]";
const lede = "mt-5 max-w-[580px] text-[17px] leading-relaxed text-white/70";

const linkPill =
  "inline-flex items-center gap-2 rounded-full bg-[#0a84ff] px-5 py-3 text-[15px] font-semibold text-white no-underline transition hover:bg-[#3b9bff] hover:shadow-[0_8px_30px_rgba(10,132,255,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#64aaff] active:scale-[0.98]";

const linkQuiet =
  "inline-flex items-center gap-1 text-[15px] font-medium text-[#64aaff] no-underline underline-offset-4 transition hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#64aaff]";

export default function KyberPage() {
  return (
    <div className="scroll-page relative min-h-dvh overflow-x-hidden bg-[#080d09] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-[radial-gradient(ellipse_at_20%_10%,rgba(45,90,55,0.35)_0%,transparent_55%),radial-gradient(ellipse_at_85%_25%,rgba(10,132,255,0.16)_0%,transparent_50%)]"
      />

      <nav className="sticky top-0 z-20 border-b border-white/[0.06] bg-[#080d09]/80 backdrop-blur-xl max-sm:backdrop-blur-none max-sm:bg-[#080d09]/95">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between px-4 py-3 sm:px-8">
          <Link href="/" className={linkQuiet}>
            <span aria-hidden>&lsaquo;</span> Caleb&rsquo;s iPad
          </Link>
          <a
            href={LANDING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={linkQuiet}
          >
            Kyber live <span aria-hidden>&rsaquo;</span>
          </a>
        </div>
      </nav>

      <header className="relative mx-auto w-full max-w-[1040px] px-4 pb-6 pt-14 sm:px-8 sm:pt-24">
        <div className="flex items-center gap-4">
          <Image
            src="/assets/icons/kyber.png"
            alt="Kyber logo, a blue crystal"
            width={72}
            height={72}
            priority
            className="h-[60px] w-[60px] rounded-[14px] shadow-[0_10px_30px_rgba(10,132,255,0.25)] ring-1 ring-white/10 sm:h-[72px] sm:w-[72px] sm:rounded-[16px]"
          />
          <p className="text-[14px] leading-snug text-white/55">
            ACAD 185, Fall 2026
            <br />
            USC Iovine and Young Academy
          </p>
        </div>
        <h1 className="mt-8 text-[64px] font-black leading-[0.95] tracking-[-0.045em] sm:text-[104px]">
          Kyber
        </h1>
        <p className="mt-5 max-w-[640px] text-[21px] leading-snug text-white/80 sm:text-[26px]">
          The easiest, quickest way for groups to pay together, right in the
          group chat.
        </p>
        <ul className="mt-8 flex list-none flex-wrap gap-2 text-[14px] text-white/60">
          {TEAM.map((name) => (
            <li
              key={name}
              className={
                name === "Caleb Newton"
                  ? "rounded-full bg-[#0a84ff]/15 px-3 py-1 font-semibold text-[#8cc2ff]"
                  : "rounded-full bg-white/[0.06] px-3 py-1"
              }
            >
              {name}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[600px] text-[16px] leading-relaxed text-white/60">
          A four-person semester project. My part was the landing page, the ads
          and the decks. Everything I did is in{" "}
          <a href="#role" className={linkQuiet}>
            my role
          </a>
          .
        </p>
      </header>

      {/* 1. The moment */}
      <Section id="moment">
        <Part n={1}>The moment</Part>
        <div className="grid items-center gap-10 md:grid-cols-[1fr_380px]">
          <div>
            <h2 className={h2}>
              Every trip starts with one friend booking it.
            </h2>
            <p className={lede}>
              This is the Big Bear chat from our deck. Everyone&rsquo;s in.
              Everyone says they&rsquo;ll pay. One person is now out $1,200.
            </p>
          </div>
          <div className="mx-auto w-full max-w-[380px] overflow-hidden rounded-[30px] border border-white/10 bg-black shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
            <div className="flex flex-col items-center gap-1 border-b border-white/[0.08] bg-[#1c1c1e]/90 px-4 pb-3 pt-4">
              <div className="flex -space-x-2" aria-hidden>
                {["bg-[#5e5ce6]", "bg-[#ff9f0a]", "bg-[#30d158]"].map((c) => (
                  <span key={c} className={`h-8 w-8 rounded-full border-2 border-[#1c1c1e] ${c}`} />
                ))}
              </div>
              <p className="text-[12px] text-white/80">
                Big Bear trip <span className="text-white/40">&rsaquo;</span>
              </p>
            </div>
            <ol className="flex list-none flex-col gap-[3px] px-3 pb-2 pt-4">
              {BIG_BEAR_CHAT.map((m, i) => {
                const lastOfRun = BIG_BEAR_CHAT[i + 1]?.from !== m.from;
                const gap =
                  i > 0 && BIG_BEAR_CHAT[i - 1].from !== m.from ? "mt-2" : "";
                return (
                  <li
                    key={i}
                    className={`flex ${m.from === "me" ? "justify-end" : "justify-start"} ${gap}`}
                  >
                    <span
                      className={`max-w-[78%] px-3.5 py-2 text-[16px] leading-[1.3] text-white ${
                        m.from === "me" ? "bg-[#0a84ff]" : "bg-[#26252a]"
                      } ${
                        lastOfRun
                          ? m.from === "me"
                            ? "rounded-[18px] rounded-br-[4px]"
                            : "rounded-[18px] rounded-bl-[4px]"
                          : "rounded-[18px]"
                      }`}
                    >
                      {m.text}
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="px-4 pb-3 text-right text-[11px] text-white/40">
              Delivered
            </p>
            <div
              className="flex items-center gap-2 border-t border-white/[0.06] px-3 py-2.5"
              aria-hidden
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[20px] leading-none text-white/70">
                +
              </span>
              <span className="flex-1 rounded-full border border-white/15 px-3.5 py-1.5 text-[15px] text-white/35">
                iMessage
              </span>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. The problem */}
      <Section id="problem" className="bg-[#0b120d]">
        <Part n={2}>The problem</Part>
        <h2 className={`${h2} max-w-[860px]`}>
          The planner fronts the whole check. Then texts &ldquo;did everyone
          Venmo me?&rdquo;
        </h2>
        <p className={lede}>
          Venmo works one request at a time, so the friend who paid becomes the
          group&rsquo;s debt collector. We heard it in our interviews before we
          ever put it on a slide.
        </p>
        <div className="mt-10 max-w-[720px]">
          <Quote
            text="I just had to text every individual person until they sent me the money."
            who="Cooper, from our customer interviews"
          />
        </div>
      </Section>

      {/* 3. The pivot */}
      <Section id="pivot">
        <Part n={3}>The pivot</Part>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className={h2}>
              We started with clubs. The interviews said no.
            </h2>
            <p className={lede}>
              We talked to 7 clubs. We needed 4 to feel the pain, and only 2
              did. So we moved to friend groups, and to the one friend who
              fronts dinner.
            </p>
          </div>
          <div className="flex flex-col gap-5">
            <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-6">
              <div
                className="grid grid-cols-7 gap-2"
                role="img"
                aria-label="7 club interviews, 2 felt the pain"
              >
                {Array.from({ length: 7 }).map((_, i) => (
                  <span
                    key={i}
                    className={
                      i < 2
                        ? "aspect-square rounded-full bg-[#0a84ff]"
                        : i < 4
                          ? "aspect-square rounded-full border border-dashed border-[#64aaff]/60"
                          : "aspect-square rounded-full border border-white/15"
                    }
                  />
                ))}
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-white/60">
                <span className="font-semibold text-white">2 of 7</span> club
                interviews felt the pain. The dashed circles are the 2 more we
                needed.
              </p>
            </div>
            <Quote
              text="There were too many people to hassle. And we just gave up."
              who="Samuel, fashion club"
            />
          </div>
        </div>
      </Section>

      {/* 4. The product, on a light ground so the real storyboard frames read as themselves */}
      <div
        aria-hidden
        className="h-24 bg-gradient-to-b from-[#080d09] to-[#f2f2f7] sm:h-32"
      />
      <section
        id="product"
        className="scroll-mt-16 bg-[#f2f2f7] text-[#1c1c1e]"
      >
        <div className="mx-auto w-full max-w-[1040px] px-4 pb-16 pt-4 sm:px-8 sm:pb-24">
          <Part n={4} light>
            The product
          </Part>
          <h2 className={`${h2} max-w-[860px]`}>
            Open Kyber in the chat. Everyone taps their food. Tapping pays for
            it.
          </h2>
          <p className="mt-5 max-w-[580px] text-[17px] leading-relaxed text-black/65">
            Our storyboard follows Maya&rsquo;s birthday dinner. Nobody
            downloads anything, nobody makes an account, and the friend who paid
            is paid back before the table clears.
          </p>
          <ol className="mt-12 grid list-none gap-5 sm:grid-cols-2">
            {STORYBOARD.map((s, i) => (
              <li
                key={s.src}
                className="group flex flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_30px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(0,0,0,0.06),0_18px_44px_rgba(0,0,0,0.1)]"
              >
                <div className="flex flex-1 items-center border-b border-black/[0.06] bg-[#fafafa] p-3 sm:p-4">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={s.w}
                    height={s.h}
                    sizes="(min-width: 640px) 480px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[13px] font-semibold text-[#0a6fd6]">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.01em]">
                    {s.step}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-black/60">
                    {s.caption}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[13px] text-black/45">
            Frames from our A20 Hero&rsquo;s Journey deck.
          </p>
        </div>
      </section>
      <div
        aria-hidden
        className="h-24 bg-gradient-to-b from-[#f2f2f7] to-[#080d09] sm:h-32"
      />

      {/* 5. The landing page */}
      <Section id="landing">
        <Part n={5}>The landing page</Part>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className={h2}>I built the page that tested it.</h2>
            <p className={lede}>
              One hook, one demo of the chat, one ask: reserve your
              group&rsquo;s spot for $1. Every link we shared carried its own
              tag, so the stats endpoint could say which group chat, ad or post
              each visit and reservation came from.
            </p>
            <div className="mt-8">
              <a
                href={LANDING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={linkPill}
              >
                Visit the live page <span aria-hidden>&rarr;</span>
              </a>
            </div>
          </div>
          <a
            href={LANDING_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kyber landing page, opens in a new tab"
            className="group block overflow-hidden rounded-[22px] border border-white/10 bg-[#0b0b0d] no-underline shadow-[0_30px_80px_rgba(0,0,0,0.45)] transition hover:-translate-y-1 hover:border-[#0a84ff]/40"
          >
            <div className="flex items-center gap-2 border-b border-white/[0.06] bg-[#161618] px-4 py-2.5">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"
                aria-hidden
              />
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#febc2e]"
                aria-hidden
              />
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#28c840]"
                aria-hidden
              />
              <span className="mx-auto truncate rounded-md bg-white/[0.06] px-3 py-0.5 text-[12px] text-white/50">
                kyber-landing.up.railway.app
              </span>
            </div>
            <div className="px-6 pb-9 pt-6 sm:px-8">
              <div className="flex items-center gap-2">
                <Image
                  src="/assets/kyber/logo.png"
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px]"
                />
                <span className="text-[15px] font-bold text-white">Kyber</span>
              </div>
              <p className="mt-9 text-center text-[30px] font-bold leading-tight tracking-[-0.03em] text-white sm:text-[36px]">
                Split it right in the{" "}
                <span className="whitespace-nowrap rounded-[14px] bg-[#0a84ff] px-2.5 text-white">
                  group chat.
                </span>
              </p>
              <p className="mx-auto mt-4 max-w-[340px] text-center text-[15px] leading-relaxed text-white/60">
                Snap the receipt and everyone pays for what they had with Apple
                Pay. Nothing for your friends to download.
              </p>
              <div className="mt-7 flex justify-center">
                <span className="rounded-full bg-[#0a84ff] px-5 py-2.5 text-[15px] font-semibold text-white transition group-hover:bg-[#3b9bff]">
                  Reserve for $1
                </span>
              </div>
            </div>
          </a>
        </div>
      </Section>

      {/* 6. The ads */}
      <Section id="ads" className="bg-[#0b120d]">
        <Part n={6}>The ads</Part>
        <h2 className={`${h2} max-w-[860px]`}>
          Don&rsquo;t pay for your friend&rsquo;s steak.
        </h2>
        <p className={lede}>
          As Ads Leader I set up Meta Ads Manager with Professor Swain and made
          our creative. These are the three v2 Facebook ads. Each one names a
          meal where splitting evenly feels unfair.
        </p>
        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
          {ADS.map((ad) => (
            <figure
              key={ad.src}
              className="w-[78%] shrink-0 snap-center overflow-hidden rounded-[18px] bg-white transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:w-auto"
            >
              <Image
                src={ad.src}
                alt={ad.alt}
                width={760}
                height={1093}
                sizes="(min-width: 640px) 330px, 78vw"
                className="h-auto w-full"
              />
            </figure>
          ))}
        </div>
        <p className="mt-3 text-[13px] text-white/40 sm:hidden">
          Swipe for all three.
        </p>
      </Section>

      {/* 7. The numbers */}
      <Section id="numbers">
        <Part n={7}>The numbers</Part>
        <h2 className={`${h2} max-w-[860px]`}>
          Swain&rsquo;s bar for a validated idea was 20%. We hit 24.6%.
        </h2>
        <div className="mt-10 grid grid-cols-3 gap-2 sm:gap-4">
          {[
            { big: "65", label: "unique visitors" },
            { big: "16", label: "$1 reservations" },
            { big: "24.6%", label: "of visitors reserved" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-[18px] border border-white/10 bg-white/[0.04] px-3 py-4 sm:rounded-[22px] sm:p-6"
            >
              <p className="text-[30px] font-bold leading-none tracking-[-0.035em] sm:text-[60px]">
                {s.big}
              </p>
              <p className="mt-2 text-[13px] leading-snug text-white/60 sm:mt-3 sm:text-[15px]">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-[22px] border border-white/10 bg-white/[0.04] p-6">
          <div className="flex items-baseline justify-between gap-4 text-[13px] text-white/60 sm:text-[14px]">
            <span>Conversion</span>
            <span>
              <span className="font-semibold text-white">24.6%</span> vs a 20% bar
            </span>
          </div>
          <div className="relative mt-5 h-3 rounded-full bg-white/10">
            <div className="h-3 w-[49.2%] rounded-full bg-[#0a84ff]" />
            <div
              className="absolute -top-2 left-[40%] h-7 w-[2px] rounded bg-white/80"
              aria-hidden
            />
          </div>
          <div className="relative mt-2 h-4 text-[12px] text-white/40">
            <span className="absolute left-0">0%</span>
            <span className="absolute left-[40%] -translate-x-1/2">20%</span>
            <span className="absolute right-0">50%</span>
          </div>
        </div>
        <p className="mt-12 max-w-[760px] text-[24px] font-semibold leading-snug tracking-[-0.015em] text-white sm:text-[30px]">
          16 of 16 outside reservations came from links shared in friends&rsquo;
          group chats.
        </p>
        <p className="mt-4 max-w-[620px] text-[14px] leading-relaxed text-white/50">
          Counted by the landing page from November 4, 2026. Our own
          team&rsquo;s test visits and reservations are left out.
        </p>
      </Section>

      {/* 8. My role */}
      <Section id="role" className="bg-[#0b120d]">
        <Part n={8}>My role</Part>
        <h2 className={`${h2} max-w-[860px]`}>
          What I did, assignment by assignment.
        </h2>
        <ul className="mt-10 grid list-none gap-4 md:grid-cols-2">
          {ROLE.map((r) => (
            <li
              key={r.title}
              className="rounded-[22px] border border-white/10 bg-white/[0.04] p-6 transition hover:border-white/20 hover:bg-white/[0.07]"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-[18px] font-semibold leading-snug tracking-[-0.01em]">
                  {r.title}
                </h3>
                <span className="shrink-0 rounded-full bg-[#0a84ff]/15 px-2.5 py-1 text-[12px] font-semibold text-[#8cc2ff]">
                  {r.tag}
                </span>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">
                {r.body}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 9. What I learned */}
      <Section id="learned">
        <Part n={9}>What I learned</Part>
        <div className="flex max-w-[780px] flex-col gap-8">
          <p className="text-[24px] font-semibold leading-snug tracking-[-0.015em] sm:text-[32px]">
            When only 2 of 7 clubs felt the pain, we changed who we were
            building for instead of pushing the same pitch harder.
          </p>
          <p className="text-[24px] font-semibold leading-snug tracking-[-0.015em] text-white/70 sm:text-[32px]">
            Links shared in group chats turned into reservations. Our TikTok got
            74 views and 0 signups.
          </p>
        </div>
      </Section>

      <footer className="mx-auto w-full max-w-[1040px] border-t border-white/[0.08] px-4 py-12 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] text-white/50">
            Kyber by Angie Guetta, Luke Borkowski, Joseph Edwards and Caleb
            Newton.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className={linkQuiet}>
              Back to my iPad
            </Link>
            <a href="mailto:calebnew@usc.edu" className={linkQuiet}>
              calebnew@usc.edu
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
