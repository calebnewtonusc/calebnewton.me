"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { projectPages, type ProjectPage } from "@/data/projects";

interface Props {
  onClose: () => void;
  orientation: string;
}

/*
 * One project, laid out the way the App Store lists an app: icon and name, an
 * Open button, the real screens in a strip, then what it is and what I built.
 */

const FONT = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif";
const BLUE = "#0A84FF";

function ProjectPageView({ p }: { p: ProjectPage }) {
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
      <motion.div
        className="ios-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        style={{ flex: 1, overflowY: "auto" }}
      >
        <div
          style={{ maxWidth: 760, margin: "0 auto", padding: "22px 20px 44px" }}
        >
          {/* Listing header */}
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div
              style={{
                position: "relative",
                width: 92,
                height: 92,
                borderRadius: 21,
                overflow: "hidden",
                flexShrink: 0,
                border: "0.5px solid rgba(0,0,0,0.1)",
              }}
            >
              <Image
                src={p.icon}
                alt=""
                fill
                sizes="184px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <h1
                style={{
                  margin: 0,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: -0.4,
                  color: "#000",
                  lineHeight: 1.15,
                }}
              >
                {p.name}
              </h1>
              <p
                style={{
                  margin: "3px 0 12px",
                  fontSize: 14,
                  color: "#6e6e73",
                  lineHeight: 1.3,
                }}
              >
                {p.subtitle}
              </p>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-open"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: 78,
                  height: 30,
                  padding: "0 18px",
                  borderRadius: 15,
                  background: BLUE,
                  color: "#fff",
                  fontSize: 15,
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Open
              </a>
            </div>
          </div>

          {/* Screens */}
          <div
            className="project-shots"
            style={{
              display: "flex",
              gap: 10,
              overflowX: "auto",
              scrollSnapType: "x mandatory",
              margin: "22px -20px 0",
              padding: "0 20px 6px",
            }}
          >
            {p.shots.map((src, i) => (
              <div
                key={src}
                style={{
                  position: "relative",
                  flex: "0 0 auto",
                  width: "min(78%, 460px)",
                  aspectRatio: "1280 / 800",
                  borderRadius: 14,
                  overflow: "hidden",
                  scrollSnapAlign: "start",
                  border: "0.5px solid rgba(0,0,0,0.12)",
                  background: "#f2f2f7",
                }}
              >
                <Image
                  src={src}
                  alt={`${p.name}, screen ${i + 1}`}
                  fill
                  sizes="(max-width: 600px) 80vw, 460px"
                  style={{ objectFit: "cover" }}
                  priority={i === 0}
                />
              </div>
            ))}
          </div>

          {/* About */}
          <p
            style={{
              margin: "22px 0 0",
              fontSize: 16,
              lineHeight: 1.5,
              color: "#1c1c1e",
            }}
          >
            {p.about}
          </p>

          <h2
            style={{
              margin: "26px 0 10px",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: -0.3,
              color: "#000",
            }}
          >
            What I built
          </h2>
          <div style={{ borderTop: "0.5px solid rgba(60,60,67,0.2)" }}>
            {p.built.map((line) => (
              <div
                key={line}
                style={{
                  display: "flex",
                  gap: 12,
                  padding: "12px 0",
                  borderBottom: "0.5px solid rgba(60,60,67,0.2)",
                  fontSize: 15,
                  lineHeight: 1.45,
                  color: "#1c1c1e",
                }}
              >
                <span
                  aria-hidden
                  style={{
                    flexShrink: 0,
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: p.accent,
                    marginTop: 7,
                  }}
                />
                {line}
              </div>
            ))}
          </div>

          {/* Link row, like the developer website row in a listing */}
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link-row"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 18,
              padding: "14px 16px",
              borderRadius: 12,
              background: "#f2f2f7",
              color: BLUE,
              textDecoration: "none",
              fontSize: 16,
            }}
          >
            <span>Visit {p.urlLabel}</span>
            <span aria-hidden style={{ fontSize: 18 }}>
              &#8599;
            </span>
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export function makeProjectApp(id: string) {
  function ProjectApp({}: Props) {
    const p = projectPages[id];
    return p ? <ProjectPageView p={p} /> : null;
  }
  ProjectApp.displayName = `ProjectApp(${id})`;
  return ProjectApp;
}
