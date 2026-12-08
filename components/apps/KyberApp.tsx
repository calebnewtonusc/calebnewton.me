"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  onClose: () => void;
  orientation: string;
}

/*
 * Kyber told as the thing it lives in: an iMessage thread. The visitor asks,
 * Caleb answers. Every figure comes from the team's "Kyber, Launch Strategy v2"
 * deck (Nov 30 results) and the 12/8 friend test; percentages only, no raw counts.
 */

type Msg =
  | { from: "them" | "me"; text: string }
  | { from: "me"; card: "groupchat" | "rate" | "insight" | "link" };

const THREAD: Msg[] = [
  { from: "them", text: "What's Kyber?" },
  {
    from: "me",
    text: "A shared AI app inside iMessage. It starts with who owes what.",
  },
  { from: "me", card: "groupchat" },
  {
    from: "me",
    text: 'Every friend group has this chat. One person fronts the whole thing, then spends a week texting "did everyone Venmo me?"',
  },
  {
    from: "me",
    text: "With Kyber you snap the receipt in the chat, everyone taps what they had, and they pay right there.",
  },
  { from: "them", text: "Why now?" },
  {
    from: "me",
    text: "iMessage apps let you build inside the chat, and AI can turn one receipt photo into line items. GamePigeon already proved friend groups will use an app together in there.",
  },
  { from: "them", text: "Did people actually want it?" },
  {
    from: "me",
    text: "We put up a landing page with a reservation and measured it.",
  },
  { from: "me", card: "rate" },
  {
    from: "me",
    text: "The sources told the real story. The reservations came from teammates dropping the link in their own group chats. People who came in from our Meta ads didn't reserve at all.",
  },
  { from: "me", card: "insight" },
  { from: "them", text: "So you launched?" },
  {
    from: "me",
    text: "No. Our Mom Test interviews showed most people already had a workaround they could live with. The pain belongs to whoever collects the money.",
  },
  {
    from: "me",
    text: "When I tested it on friends, almost nobody would pay a fee per split. So we called no go until the payment flow is tested, and narrowed the pitch to the planner who fronts the money.",
  },
  { from: "them", text: "What was your role?" },
  {
    from: "me",
    text: "Pretty much everything that shipped. I built the iMessage app and the landing page, and set up the reservation tracking behind every number above.",
  },
  {
    from: "me",
    text: "I made the ads and ran the Meta campaign, and I built the launch deck we pitched from.",
  },
  {
    from: "me",
    text: "Team: Angie Guetta, Luke Borkowski and Joseph Edwards.",
  },
  { from: "me", card: "link" },
];

const BLUE = "#0B84FE";
const GRAY = "#E9E9EB";
const FONT = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif";

/* The iOS bubble tail, drawn only on the last bubble of a run. */
function Tail({ mine }: { mine: boolean }) {
  return (
    <svg
      width="17"
      height="21"
      viewBox="0 0 17 21"
      aria-hidden
      style={{
        position: "absolute",
        bottom: 0,
        [mine ? "right" : "left"]: -6,
        transform: mine ? undefined : "scaleX(-1)",
      }}
    >
      <path
        d="M0 0v12c0 5 3 8 7 9 3 .5 6 .3 10-1-4-1-6-4-6-8V0H0z"
        fill={mine ? BLUE : GRAY}
      />
    </svg>
  );
}

function Bubble({
  from,
  tail,
  children,
}: {
  from: "them" | "me";
  tail: boolean;
  children: React.ReactNode;
}) {
  const mine = from === "me";
  return (
    <div
      style={{
        display: "flex",
        justifyContent: mine ? "flex-end" : "flex-start",
        padding: "0 6px",
      }}
    >
      <div
        style={{
          position: "relative",
          maxWidth: "76%",
          padding: "7px 13px 8px",
          borderRadius: 18,
          background: mine ? BLUE : GRAY,
          color: mine ? "white" : "#000",
          fontSize: 16,
          lineHeight: 1.33,
          letterSpacing: -0.2,
          fontFamily: FONT,
          wordBreak: "break-word",
        }}
      >
        <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
        {tail && <Tail mine={mine} />}
      </div>
    </div>
  );
}

/* Rich cards sit in the thread the way an iMessage app extension does:
   a rounded bubble with the content on top and a caption strip below. */
function Card({
  caption,
  children,
}: {
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{ display: "flex", justifyContent: "flex-end", padding: "0 6px" }}
    >
      <div
        style={{
          width: "76%",
          maxWidth: 300,
          borderRadius: 18,
          overflow: "hidden",
          background: GRAY,
          fontFamily: FONT,
        }}
      >
        <div
          style={{
            background: "#fff",
            margin: 1,
            borderRadius: "17px 17px 0 0",
            overflow: "hidden",
          }}
        >
          {children}
        </div>
        <div
          style={{ padding: "7px 12px 9px", fontSize: 13, color: "#3c3c43" }}
        >
          {caption}
        </div>
      </div>
    </div>
  );
}

/* The group chat from the deck's opening slide, shrunk into a card. */
function GroupChatCard() {
  const line = (text: string, mine: boolean) => (
    <div
      style={{
        display: "flex",
        justifyContent: mine ? "flex-end" : "flex-start",
      }}
    >
      <span
        style={{
          maxWidth: "84%",
          padding: "5px 10px",
          borderRadius: 14,
          fontSize: 13,
          lineHeight: 1.3,
          background: mine ? BLUE : GRAY,
          color: mine ? "white" : "#000",
        }}
      >
        {text}
      </span>
    </div>
  );
  return (
    <Card caption="Big Bear trip, the group chat Kyber is for">
      <div
        style={{
          padding: 10,
          display: "flex",
          flexDirection: "column",
          gap: 5,
        }}
      >
        {line("cabin's $1,200 for the weekend, I'll book it", true)}
        {line("IM SO DOWN", false)}
        {line("venmo you later!!", false)}
        {line("ok who's actually sending money", true)}
        <span
          style={{
            alignSelf: "flex-end",
            fontSize: 10,
            color: "#8e8e93",
            marginTop: 1,
          }}
        >
          Read by 7
        </span>
      </div>
    </Card>
  );
}

function RateCard() {
  return (
    <Card caption="Landing page reservations, Nov 30">
      <div style={{ padding: "16px 16px 14px" }}>
        <div
          style={{
            fontSize: 44,
            fontWeight: 700,
            letterSpacing: -1.2,
            color: "#000",
            lineHeight: 1,
          }}
        >
          22.2%
        </div>
        <div style={{ fontSize: 14, color: "#3c3c43", marginTop: 6 }}>
          of visitors reserved a spot
        </div>
        <div
          style={{
            marginTop: 14,
            height: 6,
            borderRadius: 3,
            background: GRAY,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              width: "22.2%",
              background: BLUE,
              borderRadius: 3,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -3,
              bottom: -3,
              left: "20%",
              width: 1.5,
              background: "#000",
            }}
          />
        </div>
        <div style={{ fontSize: 12, color: "#6e6e73", marginTop: 7 }}>
          The line is our 20% goal.
        </div>
      </div>
    </Card>
  );
}

function InsightCard() {
  return (
    <Card caption="What the reservation sources said">
      <div style={{ padding: "16px", background: "#0B1F3A", color: "white" }}>
        <div
          style={{
            fontSize: 20,
            fontWeight: 600,
            lineHeight: 1.22,
            letterSpacing: -0.3,
          }}
        >
          Distribution lives in the group chat, not the feed.
        </div>
      </div>
    </Card>
  );
}

function LinkCard() {
  return (
    <div
      style={{ display: "flex", justifyContent: "flex-end", padding: "0 6px" }}
    >
      <a
        href="https://kyber-landing.up.railway.app"
        target="_blank"
        rel="noopener noreferrer"
        className="kyber-link"
        style={{
          width: "76%",
          maxWidth: 300,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: 10,
          borderRadius: 18,
          background: GRAY,
          color: "#000",
          textDecoration: "none",
          fontFamily: FONT,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 44,
            height: 44,
            borderRadius: 10,
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          <Image
            src="/assets/icons/kyber.png"
            alt=""
            fill
            sizes="88px"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 600 }}>
            See the landing page
          </div>
          <div
            style={{
              fontSize: 13,
              color: "#6e6e73",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            kyber-landing.up.railway.app
          </div>
        </div>
      </a>
    </div>
  );
}

const CARDS = {
  groupchat: GroupChatCard,
  rate: RateCard,
  insight: InsightCard,
  link: LinkCard,
};

export default function KyberApp({}: Props) {
  return (
    <div
      className="app-window force-light"
      style={{
        background: "#fff",
        display: "flex",
        flexDirection: "column",
        fontFamily: FONT,
      }}
    >
      {/* Nav header, the way Messages shows a contact */}
      <div
        style={{
          flexShrink: 0,
          display: "grid",
          gridTemplateColumns: "44px 1fr 44px",
          alignItems: "center",
          padding: "10px 8px 8px",
          background: "rgba(246,246,247,0.96)",
          borderBottom: "0.5px solid rgba(0,0,0,0.12)",
        }}
      >
        <svg
          width="12"
          height="20"
          viewBox="0 0 12 20"
          aria-hidden
          style={{ justifySelf: "center" }}
        >
          <path
            d="M10 2L2 10l8 8"
            stroke={BLUE}
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
          }}
        >
          <div
            style={{
              position: "relative",
              width: 48,
              height: 48,
              borderRadius: "50%",
              overflow: "hidden",
            }}
          >
            <Image
              src="/assets/icons/kyber.png"
              alt=""
              fill
              sizes="96px"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div style={{ fontSize: 12, fontWeight: 500, color: "#000" }}>
            Kyber <span style={{ color: "#8e8e93" }}>&rsaquo;</span>
          </div>
        </div>
        <svg
          width="26"
          height="18"
          viewBox="0 0 26 18"
          aria-hidden
          style={{ justifySelf: "center" }}
        >
          <rect x="1" y="2" width="16" height="14" rx="3.5" fill={BLUE} />
          <path d="M18 7l7-4v12l-7-4z" fill={BLUE} />
        </svg>
      </div>

      {/* Thread */}
      <motion.div
        className="ios-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        style={{ flex: 1, overflowY: "auto" }}
      >
        <div
          style={{
            maxWidth: 620,
            margin: "0 auto",
            padding: "12px 10px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <div
            style={{
              textAlign: "center",
              fontSize: 11,
              color: "#8e8e93",
              margin: "4px 0 10px",
            }}
          >
            <b style={{ fontWeight: 600 }}>iMessage</b>
            <br />
            ACAD 185 team venture, Fall 2026
          </div>
          {THREAD.map((m, i) => {
            const prev = THREAD[i - 1];
            const next = THREAD[i + 1];
            const gap =
              prev && prev.from !== m.from ? (
                <div style={{ height: 10 }} />
              ) : null;
            if ("card" in m) {
              const C = CARDS[m.card];
              return (
                <div key={i}>
                  {gap}
                  <C />
                </div>
              );
            }
            const lastOfRun = !next || next.from !== m.from || "card" in next;
            return (
              <div key={i}>
                {gap}
                <Bubble from={m.from} tail={lastOfRun}>
                  {m.text}
                </Bubble>
              </div>
            );
          })}
          <div
            style={{
              textAlign: "right",
              fontSize: 11,
              color: "#8e8e93",
              margin: "3px 8px 0",
            }}
          >
            Delivered
          </div>
        </div>
      </motion.div>

      {/* Compose bar */}
      <div
        aria-hidden
        style={{
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "8px 10px 12px",
          background: "#fff",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "#EEEEF0",
            display: "grid",
            placeItems: "center",
            color: "#8e8e93",
            fontSize: 22,
            lineHeight: 1,
          }}
        >
          +
        </div>
        <div
          style={{
            flex: 1,
            height: 34,
            borderRadius: 17,
            border: "1px solid #D1D1D6",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 12px",
            color: "#AEAEB2",
            fontSize: 16,
          }}
        >
          iMessage
          <svg width="12" height="18" viewBox="0 0 12 18">
            <rect x="3" y="1" width="6" height="10" rx="3" fill="#AEAEB2" />
            <path
              d="M1 8a5 5 0 0010 0M6 13v4"
              stroke="#AEAEB2"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
