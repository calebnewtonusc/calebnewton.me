"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  onClose: () => void;
  orientation: string;
}

/*
 * SoundCheck wears its own brand (the live game's blue and cream), not the
 * iPad's. Facts come from the build notes in second-brain
 * (project_soundcheck, project_soundcheck_interviews_2026_11_09).
 */

const BLUE = "#2B5494";
const CREAM = "#E2D6C4";
const INK = "#1B2F55";
const FONT = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif";
const PLAY_URL = "https://playsoundcheck.up.railway.app";
const CODE_URL = "https://github.com/calebnewtonusc/soundcheck";

const ROUNDS = [
  { n: "1", text: "Start a room. Friends join from their phones with a code." },
  { n: "2", text: "Guess whose top artists and songs are whose." },
  {
    n: "3",
    text: "Finish on Soundtrack rounds: everyone picks a song for a prompt, votes on the anonymous picks, then the reveal plays the winner.",
  },
];

const SOLVED = [
  {
    title: "Spotify's 5 user cap",
    body: "New Spotify apps can sign in 5 accounts, and Spotify stopped granting more in 2025. So friends join with quick picks, a Spotify data export read on their own phone, or their stats.fm profile.",
  },
  {
    title: "One dorm, one IP",
    body: "A room of friends on the same WiFi shares an IP, and the rate limiter treated them as one person. After the fix, a 100 player load test went from 1203 errors to 0.",
  },
  {
    title: "Built for the second game",
    body: "In interviews, friends said they'd play the stats quiz once. The song picking round is what they wanted to come back to, so every game now ends on three of them.",
  },
];

export default function SoundCheckApp({}: Props) {
  return (
    <div
      className="app-window force-light"
      style={{
        background: BLUE,
        color: CREAM,
        display: "flex",
        flexDirection: "column",
        fontFamily: FONT,
      }}
    >
      <motion.div
        className="ios-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        style={{ flex: 1, overflowY: "auto" }}
      >
        <div
          style={{ maxWidth: 640, margin: "0 auto", padding: "18px 20px 40px" }}
        >
          {/* The game's own share card is the hero */}
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "1200 / 630",
              borderRadius: 18,
              overflow: "hidden",
            }}
          >
            <Image
              src="/assets/soundcheck-og.png"
              alt="SoundCheck. Your friends. Their music. One very competitive quiz."
              fill
              sizes="(max-width: 680px) 100vw, 640px"
              style={{ objectFit: "cover" }}
              priority
            />
          </div>

          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 16,
              flexWrap: "wrap",
            }}
          >
            <a
              href={PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sc-btn sc-btn-primary"
            >
              Play SoundCheck
            </a>
            <a
              href={CODE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sc-btn sc-btn-ghost"
            >
              Read the code
            </a>
          </div>

          {/* How a game goes */}
          <h2
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 1.4,
              textTransform: "uppercase",
              margin: "30px 0 12px",
              opacity: 0.75,
            }}
          >
            How a game goes
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {ROUNDS.map((r) => (
              <div
                key={r.n}
                style={{ display: "flex", gap: 14, alignItems: "flex-start" }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    background: CREAM,
                    color: BLUE,
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 800,
                    fontSize: 15,
                  }}
                >
                  {r.n}
                </span>
                <p
                  style={{ margin: "4px 0 0", fontSize: 16, lineHeight: 1.45 }}
                >
                  {r.text}
                </p>
              </div>
            ))}
          </div>

          {/* What it took */}
          <h2
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 1.4,
              textTransform: "uppercase",
              margin: "34px 0 12px",
              opacity: 0.75,
            }}
          >
            What it took to ship
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {SOLVED.map((s) => (
              <div
                key={s.title}
                style={{
                  background: INK,
                  borderRadius: 16,
                  padding: "14px 16px",
                }}
              >
                <div
                  style={{ fontSize: 17, fontWeight: 700, letterSpacing: -0.2 }}
                >
                  {s.title}
                </div>
                <p
                  style={{
                    margin: "6px 0 0",
                    fontSize: 15,
                    lineHeight: 1.45,
                    opacity: 0.88,
                  }}
                >
                  {s.body}
                </p>
              </div>
            ))}
          </div>

          <p
            style={{
              margin: "30px 0 0",
              fontSize: 14,
              lineHeight: 1.5,
              opacity: 0.8,
            }}
          >
            Started as our ACAD 324 team concept with Sam, Maia, Mia and Kaylie.
            I built the live game: rooms, scoring, the Spotify and stats.fm
            data, Supabase and Railway.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
