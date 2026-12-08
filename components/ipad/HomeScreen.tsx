"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { AppId, AppDef } from "@/data/content";
import {
  apps,
  dockApps,
  folderedApps,
  lockNotifications,
} from "@/data/content";
import { useClock } from "../useClock";
import TypedGreeting from "@/components/TypedGreeting";

interface Props {
  orientation: "landscape" | "portrait";
  onOpenApp: (id: AppId, origin?: { x: number; y: number }) => void;
  locked: boolean;
  onUnlock: () => void;
}

function LiveCalendarIcon({ size }: { size: number }) {
  const now = useClock();

  const dayStr = now
    ? now.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase()
    : "";
  const dayNum = now ? now.getDate() : "";

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.2255,
        overflow: "hidden",
        background: "var(--surface)",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        boxShadow: "0 0 0 0.5px rgba(0,0,0,0.14)",
      }}
    >
      <div
        style={{
          height: size * 0.32,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: size * 0.015,
        }}
      >
        <span
          style={{
            fontSize: size * 0.14,
            fontWeight: 700,
            color: "#FF3B30",
            fontFamily: "-apple-system, sans-serif",
            letterSpacing: 0.6,
            lineHeight: 1,
          }}
        >
          {dayStr}
        </span>
      </div>
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          paddingTop: size * 0.01,
        }}
      >
        <span
          style={{
            fontSize: size * 0.6,
            fontWeight: 100,
            color: "var(--label)",
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
            lineHeight: 1,
          }}
        >
          {dayNum}
        </span>
      </div>
    </div>
  );
}

/* Touch and hold an icon, the way iPadOS gives you Quick Actions. */
const QUICK_ACTIONS: Partial<
  Record<AppId, { label: string; href?: string; hash?: string }[]>
> = {
  work: [
    {
      label: "Open my resume",
      href: "https://docs.google.com/document/d/1BbwPRdFOPsMvyVyIQIpNwfNJPKM25lMFfRvBrvR8Bqs/edit?usp=sharing",
    },
  ],
  contact: [{ label: "Email me", href: "mailto:calebnew@usc.edu" }],
  settings: [{ label: "What I am about", hash: "#settings" }],
  files: [{ label: "Current", hash: "#files" }],
  calebgpt: [{ label: "Ask about Caleb", hash: "#calebgpt" }],
};

function ContextMenu({
  app,
  rect,
  onClose,
  onOpen,
}: {
  app: AppDef;
  rect: DOMRect;
  onClose: () => void;
  onOpen: () => void;
}) {
  const actions = app.updating ? [] : (QUICK_ACTIONS[app.id] ?? []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const left = Math.min(rect.left, window.innerWidth - 230);
  const top = Math.min(rect.bottom + 10, window.innerHeight - 190);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.14 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 300,
        background: "rgba(0,0,0,0.28)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
      }}
    >
      <motion.div
        initial={{ scale: 0.86, opacity: 0, y: -6 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.86, opacity: 0, y: -6 }}
        transition={{ type: "spring", stiffness: 480, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "absolute",
          left,
          top,
          width: 214,
          borderRadius: 14,
          overflow: "hidden",
          background: "rgba(250,250,250,0.86)",
          backdropFilter: "blur(22px)",
          WebkitBackdropFilter: "blur(22px)",
          boxShadow: "0 18px 50px rgba(0,0,0,0.4)",
          transformOrigin: "top left",
        }}
      >
        <div
          style={{
            padding: "9px 14px",
            fontSize: 12,
            fontWeight: 600,
            color: "#6e6e73",
            fontFamily: "-apple-system, sans-serif",
          }}
        >
          {app.name}
        </div>
        <button
          onClick={() => {
            onOpen();
            onClose();
          }}
          style={rowStyle(true)}
        >
          Open
        </button>
        {actions.map((a) => (
          <button
            key={a.label}
            onClick={() => {
              if (a.href) window.open(a.href, "_blank", "noopener,noreferrer");
              else if (a.hash) onOpen();
              onClose();
            }}
            style={rowStyle(false)}
          >
            {a.label}
          </button>
        ))}
      </motion.div>
    </motion.div>
  );
}

function rowStyle(first: boolean): React.CSSProperties {
  return {
    display: "block",
    width: "100%",
    textAlign: "left",
    padding: "11px 14px",
    fontSize: 15,
    color: "#1c1c1e",
    background: "none",
    border: "none",
    borderTop: first
      ? "0.5px solid rgba(60,60,67,0.2)"
      : "0.5px solid rgba(60,60,67,0.12)",
    cursor: "pointer",
    font: "inherit",
    fontFamily: "-apple-system, sans-serif",
    minHeight: 44,
  };
}

function AppIcon({
  app,
  size,
  onTap,
  onHold,
  showLabel = true,
}: {
  app: AppDef;
  size: number;
  onTap: (rect: DOMRect) => void;
  onHold?: (rect: DOMRect) => void;
  showLabel?: boolean;
}) {
  const holdRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const heldRef = useRef(false);
  return (
    <motion.button
      type="button"
      aria-label={
        app.folder
          ? `${app.name} folder`
          : app.external
            ? `${app.name}, opens in a new tab`
            : `Open ${app.name}`
      }
      whileTap={{ scale: 0.85 }}
      whileHover={{ scale: 1.08 }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
      onContextMenu={(e) => {
        if (!onHold) return;
        e.preventDefault();
        onHold(e.currentTarget.getBoundingClientRect());
      }}
      onPointerDown={(e) => {
        if (!onHold) return;
        heldRef.current = false;
        const rect = e.currentTarget.getBoundingClientRect();
        holdRef.current = setTimeout(() => {
          heldRef.current = true;
          onHold(rect);
        }, 480);
      }}
      onPointerUp={() => {
        if (holdRef.current) clearTimeout(holdRef.current);
      }}
      onPointerLeave={() => {
        if (holdRef.current) clearTimeout(holdRef.current);
      }}
      onClick={(e) => {
        if (heldRef.current) {
          heldRef.current = false;
          return;
        }
        onTap(e.currentTarget.getBoundingClientRect());
      }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 5,
        cursor: "pointer",
        width: size + 20,
        background: "none",
        border: "none",
        padding: 0,
        font: "inherit",
        color: "inherit",
      }}
    >
      <div
        className="app-icon"
        style={{
          width: size,
          height: size,
          background:
            app.id === "calendar"
              ? "transparent"
              : app.icon || app.folder
                ? "rgba(255,255,255,0.18)"
                : `linear-gradient(145deg, ${app.gradient[0]}, ${app.gradient[1]})`,
          backdropFilter:
            app.id !== "calendar" && (app.icon || app.folder)
              ? "blur(18px) saturate(1.8)"
              : undefined,
          WebkitBackdropFilter:
            app.id !== "calendar" && (app.icon || app.folder)
              ? "blur(18px) saturate(1.8)"
              : undefined,
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        {app.updating && <UpdatingVeil size={size} />}
        {app.id === "calendar" ? (
          <LiveCalendarIcon size={size} />
        ) : app.folder ? (
          <FolderGlyph app={app} size={size} />
        ) : app.icon ? (
          <Image
            src={app.icon}
            alt=""
            fill
            quality={95}
            sizes="256px"
            style={{
              objectFit: "cover",
              display: "block",
              transform: app.id === "settings" ? "scale(1.05)" : undefined,
            }}
          />
        ) : (
          <span
            style={{
              position: "relative",
              zIndex: 2,
              fontSize: size * 0.4,
              fontWeight: 600,
              color: "white",
              fontFamily: "-apple-system, sans-serif",
            }}
          >
            {app.name[0]}
          </span>
        )}
      </div>

      {showLabel && (
        <span
          style={{
            fontSize: 11,
            color: "white",
            textAlign: "center",
            fontWeight: 500,
            letterSpacing: -0.1,
            textShadow: "0 1px 6px rgba(0,0,0,0.8), 0 0 12px rgba(0,0,0,0.5)",
            maxWidth: size + 16,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            lineHeight: 1.2,
          }}
        >
          {app.updating ? "Updating…" : app.name}
        </span>
      )}
    </motion.button>
  );
}

export default function HomeScreen({
  orientation,
  onOpenApp,
  locked,
  onUnlock,
}: Props) {
  const isLandscape = orientation === "landscape";

  const time = useClock();
  const containerRef = useRef<HTMLDivElement>(null);

  const timeStr = time
    ? time.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: false,
      })
    : "";
  const dateStr = time
    ? time.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    : "";

  const cols = isLandscape ? 5 : 4;
  const iconSize = isLandscape ? 68 : 72;

  const dockAppDefs = dockApps
    .map((id) => apps.find((a) => a.id === id)!)
    .filter(Boolean);

  const nonDockApps = apps.filter(
    (app) => !dockApps.includes(app.id) && !folderedApps.includes(app.id),
  );
  // Every icon gets an explicit cell. The middle column (or two, in portrait)
  // stays clear so the photo's face shows. In landscape the overhaul widget
  // owns the top left 2 by 2; in portrait it is a pill above the grid, since
  // 7 rows ran under the dock on a 375x667 phone.
  const clearCols = isLandscape ? [2] : [1, 2];
  const widgetCells = isLandscape ? ["0-0", "0-1", "1-0", "1-1"] : [];
  const gridItems: { app: AppDef; row: number; col: number }[] = [];
  {
    let cell = 0;
    for (const app of nonDockApps) {
      for (;;) {
        const row = Math.floor(cell / cols);
        const col = cell % cols;
        cell++;
        if (clearCols.includes(col) || widgetCells.includes(`${row}-${col}`))
          continue;
        gridItems.push({ app, row, col });
        break;
      }
    }
  }

  const [heldApp, setHeldApp] = useState<{ app: AppDef; rect: DOMRect } | null>(
    null,
  );

  const [openFolder, setOpenFolder] = useState<AppDef | null>(null);

  // Any app opening (a deep link, Spotlight, a notification) closes an open
  // folder, or the folder would sit on top of the app window.
  useEffect(() => {
    const close = () => setOpenFolder(null);
    window.addEventListener("hashchange", close);
    window.addEventListener("popstate", close);
    return () => {
      window.removeEventListener("hashchange", close);
      window.removeEventListener("popstate", close);
    };
  }, []);

  const [updatingApp, setUpdatingApp] = useState<AppDef | null>(null);

  const handleOpen = (app: AppDef, rect?: DOMRect) => {
    if (app.updating) {
      setUpdatingApp(app);
    } else if (app.folder) {
      setOpenFolder(app);
    } else if (app.route) {
      window.location.assign(app.route);
    } else if (app.external) {
      window.open(app.external, "_blank", "noopener,noreferrer");
    } else {
      onOpenApp(
        app.id,
        rect
          ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
          : undefined,
      );
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Wallpaper */}
      {}
      <Image
        src="/assets/CalebAtBeachUSCHoodie.jpg"
        alt=""
        fill
        priority
        quality={92}
        sizes="100vw"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center top",
          zIndex: 0,
        }}
      />
      {/* Scrim */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.15)",
          zIndex: 1,
        }}
      />

      {/* Lock Screen */}
      <AnimatePresence>
        {locked && (
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
            role="button"
            tabIndex={0}
            aria-label="Unlock and open the home screen"
            onClick={onUnlock}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onUnlock();
              }
            }}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 30,
              cursor: "pointer",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              padding: isLandscape ? "18px 0 14px" : "28px 0 18px",
            }}
          >
            {/* Lock wallpaper */}
            {}
            <Image
              src="/assets/everything_night_main.jpg"
              alt=""
              fill
              priority
              quality={92}
              sizes="100vw"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center center",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.18)",
              }}
            />

            {/* Time + Date + Name grouped at top */}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                textAlign: "center",
                color: "white",
                fontFamily:
                  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 0,
              }}
            >
              <div
                style={{
                  fontSize: isLandscape ? 60 : 72,
                  fontWeight: 200,
                  letterSpacing: -2,
                  lineHeight: 1,
                }}
              >
                {timeStr}
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 400,
                  marginTop: 8,
                  opacity: 0.9,
                  letterSpacing: 0.1,
                }}
              >
                {dateStr}
              </div>
              <div style={{ marginTop: isLandscape ? 14 : 18 }}>
                <div
                  style={{
                    fontSize: isLandscape ? 20 : 22,
                    fontWeight: 600,
                    letterSpacing: -0.4,
                  }}
                >
                  Caleb Newton
                </div>
                <div style={{ marginTop: 6 }}>
                  <TypedGreeting fontSize={13} isLandscape={isLandscape} />
                </div>
              </div>
            </div>

            {/* Lock screen notifications: the strongest true things, read before the tap */}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                width: "100%",
                maxWidth: isLandscape ? 380 : 340,
                padding: "0 16px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                marginTop: "auto",
                marginBottom: isLandscape ? 18 : 28,
                fontFamily:
                  "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
              }}
            >
              {lockNotifications.map((n, i) => {
                const app = apps.find((a) => a.id === n.app);
                return (
                  <motion.div
                    key={n.id}
                    initial={{ opacity: 0, y: 14, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      delay: 0.9 + i * 0.35, // measured: siblings arriving together (pre-existing lock screen stagger)
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      padding: "10px 12px",
                      borderRadius: 18,
                      background: "rgba(30,30,30,0.42)",
                      backdropFilter: "blur(28px) saturate(170%)",
                      WebkitBackdropFilter: "blur(28px) saturate(170%)",
                      border: "0.5px solid rgba(255,255,255,0.14)",
                      color: "white",
                      textAlign: "left",
                    }}
                  >
                    {app?.icon && (
                      <Image
                        src={app.icon}
                        alt=""
                        width={30}
                        height={30}
                        style={{ borderRadius: 7, flexShrink: 0, marginTop: 1 }}
                      />
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          gap: 8,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: 600,
                            letterSpacing: -0.1,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {n.title}
                        </span>
                        <span
                          style={{
                            fontSize: 11,
                            color: "rgba(255,255,255,0.55)",
                            flexShrink: 0,
                          }}
                        >
                          {n.when}
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: 12.5,
                          lineHeight: 1.35,
                          color: "rgba(255,255,255,0.86)",
                          marginTop: 1,
                        }}
                      >
                        {n.body}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Tap to unlock */}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                textAlign: "center",
                color: "rgba(255,255,255,0.55)",
                fontSize: 12,
                fontFamily: "-apple-system, sans-serif",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                letterSpacing: 0.2,
              }}
            >
              <motion.div
                animate={{ y: [-2, 2, -2] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M18 15l-6-6-6 6"
                    stroke="rgba(255,255,255,0.55)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
              <span>Swipe to unlock</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Home Screen Content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* App grid */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            padding: isLandscape ? "40px 20px 8px" : "48px 16px 8px",
            overflow: "hidden",
          }}
        >
          {!isLandscape && (
            <OverhaulWidget
              pill
              onOpen={() => {
                const shipped = apps.find((a) => a.id === "receipts");
                if (shipped) setOpenFolder(shipped);
              }}
              style={{ position: "absolute", top: 8, left: 0, right: 0, marginInline: "auto", width: "fit-content", zIndex: 3 }}
            />
          )}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              gap: isLandscape ? "18px 8px" : "20px 4px",
              justifyItems: "center",
              alignContent: "start",
            }}
          >
            {isLandscape && (
              <OverhaulWidget
                onOpen={() => {
                  const shipped = apps.find((a) => a.id === "receipts");
                  if (shipped) setOpenFolder(shipped);
                }}
                style={{ gridRow: "1 / span 2", gridColumn: "1 / span 2" }}
              />
            )}
            {gridItems.map(({ app, row, col }) => (
              <div
                key={app.id}
                style={{ gridRow: row + 1, gridColumn: col + 1 }}
              >
                <AppIcon
                  app={app}
                  size={iconSize}
                  onTap={(rect) => handleOpen(app, rect)}
                  onHold={(rect) => setHeldApp({ app, rect })}
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Liquid Glass Dock */}
        <div
          style={{
            padding: isLandscape ? "0 20px 8px" : "0 14px 10px",
            flexShrink: 0,
          }}
        >
          <div
            className="dock"
            style={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              padding: isLandscape ? "8px 16px" : "9px 12px",
            }}
          >
            {dockAppDefs.map((app) => (
              <AppIcon
                key={app.id}
                app={app}
                size={isLandscape ? 48 : dockAppDefs.length > 6 ? 46 : 52}
                onTap={(rect) => handleOpen(app, rect)}
                onHold={(rect) => setHeldApp({ app, rect })}
                showLabel={false}
              />
            ))}
          </div>
        </div>

        {/* Home indicator */}
        <div
          style={{
            height: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 4,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 120,
              height: 4,
              borderRadius: 2,
              background: "rgba(255,255,255,0.6)",
              opacity: 0.5,
            }}
          />
        </div>
      </div>
      <AnimatePresence>
        {heldApp && (
          <ContextMenu
            app={heldApp.app}
            rect={heldApp.rect}
            onClose={() => setHeldApp(null)}
            onOpen={() => handleOpen(heldApp.app, heldApp.rect)}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {updatingApp?.updating && (
          <UpdatingAlert
            title={updatingApp.updating.title}
            message={updatingApp.updating.message}
            onClose={() => setUpdatingApp(null)}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {openFolder && (
          <FolderOverlay
            folder={openFolder}
            iconSize={iconSize}
            onClose={() => setOpenFolder(null)}
            onOpen={(app, rect) => {
              setOpenFolder(null);
              handleOpen(app, rect);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* An app mid-update on iOS: the icon goes dark and a progress pie sits in the
   middle. The pie creeps forward slowly and never finishes. */
function UpdatingVeil({ size }: { size: number }) {
  const r = size * 0.2;
  const c = 2 * Math.PI * (r / 2);
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 3,
        background: "rgba(0,0,0,0.55)",
        display: "grid",
        placeItems: "center",
      }}
    >
      <svg
        width={r * 2 + 6}
        height={r * 2 + 6}
        viewBox={`0 0 ${r * 2 + 6} ${r * 2 + 6}`}
      >
        <circle
          cx={r + 3}
          cy={r + 3}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth={Math.max(0.8, size * 0.028)}
        />
        <motion.circle
          cx={r + 3}
          cy={r + 3}
          r={r / 2}
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth={r}
          strokeDasharray={c}
          transform={`rotate(-90 ${r + 3} ${r + 3})`}
          initial={{ strokeDashoffset: c * 0.38 }}
          animate={{ strokeDashoffset: c * 0.31 }}
          transition={{ duration: 40, ease: "linear" }}
        />
      </svg>
    </div>
  );
}

/* A home screen widget saying the iPad is mid-overhaul. Frosted like the
   folders, one orange signal, and a bar that keeps working. Tapping it opens
   Shipped, the part that is done. On a phone it shrinks to a pill above the
   grid, so the icons keep their six rows. */
function OverhaulWidget({
  pill = false,
  onOpen,
  style,
}: {
  pill?: boolean;
  onOpen: () => void;
  style?: React.CSSProperties;
}) {
  const glass: React.CSSProperties = {
    border: "0.5px solid rgba(255,255,255,0.35)",
    background: "rgba(20,20,22,0.42)",
    backdropFilter: "blur(24px) saturate(1.6)",
    WebkitBackdropFilter: "blur(24px) saturate(1.6)",
    color: "white",
    cursor: "pointer",
    font: "inherit",
    fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
  };
  const kicker = (
    <span
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: 1.1,
        textTransform: "uppercase",
        color: "#FF9F0A",
        flexShrink: 0,
      }}
    >
      <span className="overhaul-dot" aria-hidden />
      Overhaul
    </span>
  );
  const bar = (
    <span className="overhaul-track" aria-hidden style={pill ? { width: 54, flexShrink: 0 } : undefined}>
      <span className="overhaul-bar" />
    </span>
  );

  if (pill) {
    return (
      <motion.button
        type="button"
        onClick={onOpen}
        aria-label="Site overhaul in progress. Open Shipped"
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        style={{
          ...glass,
          ...style,
          display: "flex",
          alignItems: "center",
          gap: 10,
          height: 32,
          padding: "0 14px",
          borderRadius: 16,
        }}
      >
        {kicker}
        <span style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>Being rebuilt</span>
        {bar}
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label="Site overhaul in progress. Open Shipped"
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      style={{
        ...glass,
        ...style,
        alignSelf: "stretch",
        justifySelf: "stretch",
        margin: "0 10px 22px",
        padding: "16px 18px",
        borderRadius: 26,
        textAlign: "left",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {kicker}
      <span style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.15, letterSpacing: -0.3 }}>
        This iPad is being rebuilt.
      </span>
      <span style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {bar}
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.72)", lineHeight: 1.3 }}>
          Most apps are updating. Shipped is open.
        </span>
      </span>
    </motion.button>
  );
}

/* The iOS alert a tap on an updating app brings up. */
function UpdatingAlert({
  title,
  message,
  onClose,
}: {
  title: string;
  message: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      onClick={onClose}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 45,
        display: "grid",
        placeItems: "center",
        background: "rgba(0,0,0,0.3)",
      }}
    >
      <motion.div
        role="alertdialog"
        aria-labelledby="updating-title"
        aria-describedby="updating-msg"
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ type: "spring", stiffness: 520, damping: 34 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 270,
          borderRadius: 14,
          overflow: "hidden",
          background: "rgba(242,242,247,0.88)",
          backdropFilter: "blur(30px) saturate(1.8)",
          WebkitBackdropFilter: "blur(30px) saturate(1.8)",
          fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
          textAlign: "center",
        }}
      >
        <div style={{ padding: "19px 16px 18px" }}>
          <div
            id="updating-title"
            style={{
              fontSize: 17,
              fontWeight: 600,
              color: "#000",
              letterSpacing: -0.2,
            }}
          >
            {title}
          </div>
          <div
            id="updating-msg"
            style={{
              fontSize: 13,
              color: "#000",
              marginTop: 4,
              lineHeight: 1.35,
            }}
          >
            {message}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          style={{
            display: "block",
            width: "100%",
            height: 44,
            border: "none",
            borderTop: "0.5px solid rgba(60,60,67,0.29)",
            background: "transparent",
            color: "#007AFF",
            fontSize: 17,
            fontWeight: 600,
            cursor: "pointer",
            font: "inherit",
          }}
        >
          OK
        </button>
      </motion.div>
    </motion.div>
  );
}

/* The folder's own icon: its apps in miniature on frosted glass, like iOS. */
function FolderGlyph({ app, size }: { app: AppDef; size: number }) {
  const kids = (app.folder ?? [])
    .map((id) => apps.find((a) => a.id === id))
    .filter((a): a is AppDef => Boolean(a));
  const mini = Math.round(size * 0.24);
  const gap = Math.round(size * 0.06);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "grid",
        // Always a full 3 by 3 board, filled from the top left like iOS, so
        // a folder of 4 keeps its icons in the top rows.
        gridTemplateColumns: `repeat(3, ${mini}px)`,
        gridTemplateRows: `repeat(3, ${mini}px)`,
        gap,
        alignContent: "center",
        justifyContent: "center",
      }}
    >
      {kids.slice(0, 9).map((k) => (
        <div
          key={k.id}
          style={{
            position: "relative",
            width: mini,
            height: mini,
            borderRadius: mini * 0.24,
            overflow: "hidden",
            background: `linear-gradient(145deg, ${k.gradient[0]}, ${k.gradient[1]})`,
          }}
        >
          {k.icon && (
            <Image
              src={k.icon}
              alt=""
              fill
              sizes="64px"
              style={{ objectFit: "cover" }}
            />
          )}
          {k.updating && <UpdatingVeil size={mini} />}
        </div>
      ))}
    </div>
  );
}

function FolderOverlay({
  folder,
  iconSize,
  onClose,
  onOpen,
}: {
  folder: AppDef;
  iconSize: number;
  onClose: () => void;
  onOpen: (app: AppDef, rect: DOMRect) => void;
}) {
  const kids = (folder.folder ?? [])
    .map((id) => apps.find((a) => a.id === id))
    .filter((a): a is AppDef => Boolean(a));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-label={`${folder.name} folder`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      onClick={onClose}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 40,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        background: "rgba(0,0,0,0.28)",
        backdropFilter: "blur(24px) saturate(1.4)",
        WebkitBackdropFilter: "blur(24px) saturate(1.4)",
      }}
    >
      <h2
        style={{
          margin: 0,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -0.4,
          color: "white",
          fontFamily: "-apple-system, sans-serif",
          textShadow: "0 1px 8px rgba(0,0,0,0.35)",
        }}
      >
        {folder.name}
      </h2>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 32 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(3, ${iconSize + 20}px)`,
          gap: "18px 10px",
          padding: "24px 20px",
          borderRadius: 36,
          background: "rgba(255,255,255,0.22)",
          backdropFilter: "blur(30px) saturate(1.8)",
          WebkitBackdropFilter: "blur(30px) saturate(1.8)",
          border: "0.5px solid rgba(255,255,255,0.35)",
        }}
      >
        {kids.map((k) => (
          <AppIcon
            key={k.id}
            app={k}
            size={iconSize}
            onTap={(rect) => onOpen(k, rect)}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
