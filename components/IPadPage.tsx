"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  MotionConfig,
  animate as fmAnimate,
} from "framer-motion";
import IPadFrame from "./ipad/IPadFrame";
import HomeScreen from "./ipad/HomeScreen";
import AppWindow from "./apps/AppWindow";
import SpotifyApp from "./apps/SpotifyApp";
import type { AppId } from "@/data/content";
import { apps } from "@/data/content";
import ParticlesBackground from "./ParticlesBackground";
import Spotlight from "./Spotlight";
import ControlCenter from "./ControlCenter";
import NotificationCenter from "./NotificationCenter";
import ScreenTimeNotice from "./ScreenTimeNotice";

const IPAD_LANDSCAPE = { w: 900, h: 630 };
const IPAD_PORTRAIT = { w: 630, h: 900 };

// On a phone the iPad was a 0.57x miniature inside the phone, so 13px text
// rendered at about 7px. Below 600px wide the screen becomes the whole
// viewport instead, laid out at an iPhone Pro Max logical width.
const PHONE_W = 430;

function isPhoneViewport() {
  return window.innerWidth < 600 && window.innerHeight > window.innerWidth;
}

function measurePhone() {
  return isPhoneViewport()
    ? {
        w: PHONE_W,
        h: Math.round((window.innerHeight * PHONE_W) / window.innerWidth),
      }
    : null;
}

export default function IPadPage() {
  const [orientation, setOrientation] = useState<"landscape" | "portrait">(
    "landscape",
  );
  const [openApp, setOpenApp] = useState<AppId | null>(null);
  const [locked, setLocked] = useState(true);
  const [screenOff, setScreenOff] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [phoneSize, setPhoneSize] = useState<{ w: number; h: number } | null>(
    null,
  );
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [notifCenterOpen, setNotifCenterOpen] = useState(false);
  const [brightness, setBrightness] = useState(1);
  const [openOrigin, setOpenOrigin] = useState<{ x: number; y: number } | null>(
    null,
  );

  const scaleMotionValue = useMotionValue(0.97);

  // 3D drag-to-rotate
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 260, damping: 28 });
  const springY = useSpring(rotY, { stiffness: 260, damping: 28 });
  const shadowOffsetX = useTransform(springY, [-30, 30], [-40, 40]);
  const shadowOffsetY = useTransform(springX, [-30, 30], [40, -40]);
  const dropShadow = useMotionTemplate`drop-shadow(${shadowOffsetX}px ${shadowOffsetY}px 60px rgba(0,0,0,0.55))`;
  const ipadDragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    rx: 0,
    ry: 0,
  });
  const [isDragging3D, setIsDragging3D] = useState(false);

  const resizeDragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startScale: 1,
    corner: "br" as "tl" | "tr" | "bl" | "br",
  });
  const prevOrientRef = useRef<"landscape" | "portrait" | null>(null);
  const prevAutoScaleRef = useRef<number>(0.97);

  // Spotify home zone hover/wheel detection
  const spotifyWrapperRef = useRef<HTMLDivElement>(null);
  const [spotifyPillHovered, setSpotifyPillHovered] = useState(false);
  const spotifyOpenRef = useRef(false);

  useEffect(() => {
    spotifyOpenRef.current = openApp === "spotify";
    if (openApp !== "spotify") setSpotifyPillHovered(false);
  }, [openApp]);

  useEffect(() => {
    const el = spotifyWrapperRef.current;
    if (!el) return;
    const CLOSE_ZONE = 60;
    const HOVER_ZONE = 60;
    const onWheel = (e: WheelEvent) => {
      if (!spotifyOpenRef.current) return;
      if (!el.contains(e.target as Node)) return;
      const rect = el.getBoundingClientRect();
      if (e.clientY >= rect.bottom - CLOSE_ZONE) setOpenApp(null);
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!spotifyOpenRef.current) return;
      if (!el.contains(e.target as Node)) {
        setSpotifyPillHovered(false);
        return;
      }
      const rect = el.getBoundingClientRect();
      setSpotifyPillHovered(e.clientY >= rect.bottom - HOVER_ZONE);
    };
    window.addEventListener("wheel", onWheel, { passive: true, capture: true });
    window.addEventListener("mousemove", onMouseMove);
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  // Swipe down from the top right corner opens Control Center, top left opens
  // Notification Center. Same split iPadOS uses.
  useEffect(() => {
    if (locked) return;
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY <= 12 || e.clientY >= window.innerHeight * 0.22) return;
      if (e.clientX > window.innerWidth * 0.62) {
        setNotifCenterOpen(false);
        setControlCenterOpen(true);
      } else if (e.clientX < window.innerWidth * 0.38) {
        setControlCenterOpen(false);
        setNotifCenterOpen(true);
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [locked]);

  useEffect(() => {
    if (locked) return;
    let sx = 0,
      sy = 0;
    let corner: "left" | "right" | null = null;
    const onStart = (e: TouchEvent) => {
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      const top = sy < window.innerHeight * 0.26;
      corner = !top
        ? null
        : sx > window.innerWidth * 0.62
          ? "right"
          : sx < window.innerWidth * 0.38
            ? "left"
            : null;
    };
    const onEnd = (e: TouchEvent) => {
      if (!corner) return;
      const dy = e.changedTouches[0].clientY - sy;
      if (dy <= 55) return;
      if (corner === "right") {
        setNotifCenterOpen(false);
        setControlCenterOpen(true);
      } else {
        setControlCenterOpen(false);
        setNotifCenterOpen(true);
      }
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [locked]);

  // Swipe down on the home screen opens search, since Cmd+K does not exist on a phone
  useEffect(() => {
    if (locked || openApp) return;
    let startY = 0;
    let startX = 0;
    const onStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
    };
    const onEnd = (e: TouchEvent) => {
      const dy = e.changedTouches[0].clientY - startY;
      const dx = Math.abs(e.changedTouches[0].clientX - startX);
      if (dy > 70 && dy > dx * 1.5) setSpotlightOpen(true);
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [locked, openApp]);

  // Some icons are not app windows: an app with a route is its own page, and
  // the link apps open a new tab. Spotlight, notifications and deep links all come
  // through here so none of them opens an empty window for those.
  const openAppById = useCallback((id: AppId) => {
    const app = apps.find((a) => a.id === id);
    // A folder has no window of its own; a deep link to one just lands on home.
    if (app?.folder || app?.updating) {
      setOpenApp(null);
      return;
    }
    if (app?.route) {
      window.location.assign(app.route);
      return;
    }
    if (app?.external) {
      window.open(app.external, "_blank", "noopener,noreferrer");
      return;
    }
    setOpenApp(id);
  }, []);

  // Deep links: the open app lives in the URL so back works and links are shareable
  useEffect(() => {
    const idFromHash = () =>
      (window.location.hash.replace("#", "") || null) as AppId | null;
    const apply = () => {
      const id = idFromHash();
      if (id) {
        openAppById(id);
        setLocked(false);
      } else {
        setOpenApp(null);
      }
    };
    apply();
    window.addEventListener("popstate", apply);
    window.addEventListener("hashchange", apply);
    return () => {
      window.removeEventListener("popstate", apply);
      window.removeEventListener("hashchange", apply);
    };
  }, [openAppById]);

  // Do not write the hash until the initial one has been read, or the first
  // render wipes an incoming deep link before it is applied.
  const hashReadyRef = useRef(false);
  useEffect(() => {
    if (!hashReadyRef.current) {
      hashReadyRef.current = true;
      if (window.location.hash) return;
    }
    const want = openApp ? `#${openApp}` : "";
    if (window.location.hash !== want) {
      window.history.replaceState(null, "", want || window.location.pathname);
    }
  }, [openApp]);

  // Preload the two above-the-fold portraits
  useEffect(() => {
    ["/assets/CalebAtBeachUSCHoodie.jpg", "/assets/CalebAtUSC.jpg"].forEach(
      (url) => {
        const img = new window.Image();
        img.src = url;
      },
    );
  }, []);

  const calcScale = useCallback((orient: "landscape" | "portrait") => {
    if (isPhoneViewport()) return window.innerWidth / PHONE_W;
    const ipad = orient === "landscape" ? IPAD_LANDSCAPE : IPAD_PORTRAIT;
    let availW: number;
    if (orient === "landscape") {
      const labelFontSize = Math.max(
        64,
        Math.min(window.innerHeight * 0.1, 144),
      );
      const reserve = labelFontSize + 20;
      availW = window.innerWidth - reserve * 2;
    } else {
      availW = window.innerWidth * 0.92;
    }
    const scaleW = availW / ipad.w;
    const scaleH =
      orient === "portrait"
        ? (window.innerHeight * 0.95) / (ipad.h + 96 * 2 + 48)
        : (window.innerHeight * 0.9) / ipad.h;
    return Math.min(scaleW, scaleH, 1.4);
  }, []);

  const getOrientation = useCallback((): "landscape" | "portrait" => {
    const isMobile =
      window.innerWidth <= 1024 &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0);
    if (isMobile)
      return window.innerWidth > window.innerHeight ? "landscape" : "portrait";
    return window.innerWidth < 960 ? "portrait" : "landscape";
  }, []);

  // Initial mount
  useEffect(() => {
    const initial = getOrientation();
    setOrientation(initial);
    prevOrientRef.current = initial;
    const initScale = calcScale(initial);
    scaleMotionValue.set(initScale);
    prevAutoScaleRef.current = initScale;
    setPhoneSize(measurePhone());
    setMounted(true);
  }, [getOrientation, calcScale, scaleMotionValue]);

  // Window resize: the iPad refits the window. It used to keep whatever
  // proportion a corner drag had left it at, which meant one drag locked it to
  // that ratio forever: every later resize scaled a tiny iPad by a tiny amount
  // and it never filled the window again. Resizing the window is the user
  // asking for a refit, so the manual size lasts until they do that.
  useEffect(() => {
    let pending = false;
    const onResize = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        const next = getOrientation();
        const orientChanged = next !== prevOrientRef.current;
        setOrientation(next);
        setPhoneSize(measurePhone());

        // A corner drag in flight owns the scale until the mouse comes up.
        if (!resizeDragRef.current.active) {
          const autoScale = calcScale(next);
          prevAutoScaleRef.current = autoScale;

          if (orientChanged) {
            // A flip is a big visual change, so it springs rather than snaps.
            fmAnimate(scaleMotionValue, autoScale, {
              type: "spring",
              stiffness: 260,
              damping: 28,
              restDelta: 0.001,
            });
          } else {
            scaleMotionValue.set(autoScale);
          }
        }

        if (orientChanged) prevOrientRef.current = next;
      });
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [getOrientation, calcScale, scaleMotionValue]);

  // Corner drag resize
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!resizeDragRef.current.active) return;
      const dx = e.clientX - resizeDragRef.current.startX;
      const dy = e.clientY - resizeDragRef.current.startY;
      const { corner } = resizeDragRef.current;
      let delta: number;
      if (corner === "br") delta = (dx + dy) / 500;
      else if (corner === "bl") delta = (-dx + dy) / 500;
      else if (corner === "tr") delta = (dx - dy) / 500;
      else delta = (-dx - dy) / 500;
      const maxScale = calcScale(getOrientation());
      const newScale = Math.max(
        0.25,
        Math.min(maxScale, resizeDragRef.current.startScale + delta),
      );
      scaleMotionValue.set(newScale);
    };
    const handleMouseUp = () => {
      resizeDragRef.current.active = false;
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [scaleMotionValue, calcScale, getOrientation]);

  // 3D drag handlers
  // Escape closes the open app, matching every other windowed UI
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setLocked(false);
        setSpotlightOpen(false);
        setNotifCenterOpen(false);
        setControlCenterOpen((v) => !v);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "i") {
        e.preventDefault();
        setLocked(false);
        setSpotlightOpen(false);
        setControlCenterOpen(false);
        setNotifCenterOpen((v) => !v);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setLocked(false);
        setControlCenterOpen(false);
        setNotifCenterOpen(false);
        setSpotlightOpen((v) => !v);
        return;
      }
      if (e.key === "Escape") {
        // Only the top layer closes. The overlays handle their own Escape.
        if (controlCenterOpen || spotlightOpen || notifCenterOpen) return;
        setOpenApp(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [controlCenterOpen, spotlightOpen, notifCenterOpen]);

  const lockedRef = useRef(true);
  useEffect(() => {
    lockedRef.current = locked;
  }, [locked]);

  const onIpadMouseDown = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement;
      if (target.closest(".app-window")) return;
      if (lockedRef.current) return;
      e.preventDefault();
      ipadDragRef.current = {
        active: true,
        startX: e.clientX,
        startY: e.clientY,
        rx: rotX.get(),
        ry: rotY.get(),
      };
      setIsDragging3D(true);
    },
    [rotX, rotY],
  );

  const onIpadTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement;
      if (target.closest(".app-window")) return;
      if (lockedRef.current) return;
      // A phone is held, not turned over on a desk: no 3D tilt.
      if (isPhoneViewport()) return;
      const touch = e.touches[0];
      ipadDragRef.current = {
        active: true,
        startX: touch.clientX,
        startY: touch.clientY,
        rx: rotX.get(),
        ry: rotY.get(),
      };
    },
    [rotX, rotY],
  );

  useEffect(() => {
    const MAX_ROT = 30;
    const onMove = (e: MouseEvent) => {
      if (!ipadDragRef.current.active) return;
      const dx = e.clientX - ipadDragRef.current.startX;
      const dy = e.clientY - ipadDragRef.current.startY;
      rotY.set(
        Math.max(
          -MAX_ROT,
          Math.min(MAX_ROT, ipadDragRef.current.ry + dx * 0.25),
        ),
      );
      rotX.set(
        Math.max(
          -MAX_ROT,
          Math.min(MAX_ROT, ipadDragRef.current.rx + dy * -0.25),
        ),
      );
    };
    const onUp = () => {
      if (!ipadDragRef.current.active) return;
      ipadDragRef.current.active = false;
      setIsDragging3D(false);
      rotX.set(0);
      rotY.set(0);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!ipadDragRef.current.active) return;
      const touch = e.touches[0];
      const dx = touch.clientX - ipadDragRef.current.startX;
      const dy = touch.clientY - ipadDragRef.current.startY;
      rotY.set(
        Math.max(
          -MAX_ROT,
          Math.min(MAX_ROT, ipadDragRef.current.ry + dx * 0.25),
        ),
      );
      rotX.set(
        Math.max(
          -MAX_ROT,
          Math.min(MAX_ROT, ipadDragRef.current.rx + dy * -0.25),
        ),
      );
    };
    const onSelectStart = (e: Event) => {
      if (ipadDragRef.current.active) e.preventDefault();
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onUp);
    document.addEventListener("selectstart", onSelectStart);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onUp);
      document.removeEventListener("selectstart", onSelectStart);
    };
  }, [rotX, rotY]);

  // Swipe-to-unlock detection
  useEffect(() => {
    if (!locked) return;
    let startX = 0,
      startY = 0;
    const onDown = (e: MouseEvent) => {
      startX = e.clientX;
      startY = e.clientY;
    };
    const onUp = (e: MouseEvent) => {
      if (
        Math.abs(e.clientX - startX) > 15 ||
        Math.abs(e.clientY - startY) > 15
      )
        setLocked(false);
    };
    const onTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (
        Math.abs(e.changedTouches[0].clientX - startX) > 15 ||
        Math.abs(e.changedTouches[0].clientY - startY) > 15
      )
        setLocked(false);
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > 10 || Math.abs(e.deltaY) > 10) setLocked(false);
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("wheel", onWheel);
    };
  }, [locked]);

  const handlePowerPress = useCallback(() => {
    if (screenOff) {
      setScreenOff(false);
      setLocked(true);
      setOpenApp(null);
    } else {
      setScreenOff(true);
    }
  }, [screenOff]);

  const isPortrait = orientation === "portrait";

  const calebsPortraitStyle: React.CSSProperties = {
    background:
      "linear-gradient(175deg, #ffffff 0%, #e0eed0 50%, #9eba8e 100%)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    color: "transparent",
    fontSize: "6rem",
    fontWeight: 900,
    letterSpacing: "-0.04em",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif",
    lineHeight: 1,
    userSelect: "none",
    pointerEvents: "none",
    textAlign: "center",
    flexShrink: 0,
  };

  const iPadPortraitStyle: React.CSSProperties = {
    background: "linear-gradient(5deg, #ffffff 0%, #d8edcc 55%, #8aab84 100%)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    color: "transparent",
    fontSize: "6rem",
    fontWeight: 900,
    letterSpacing: "-0.04em",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif",
    lineHeight: 1,
    userSelect: "none",
    pointerEvents: "none",
    textAlign: "center",
    flexShrink: 0,
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="ipad-viewport">
        <div className="page-bg" aria-hidden="true" />

        {/* Particle background: behind iPad, pointer-events disabled */}
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1,
            pointerEvents: "none",
          }}
        >
          <ParticlesBackground />
        </div>

        {/* Landscape: fixed vertical labels */}
        <AnimatePresence>
          {!isPortrait && (
            <motion.div
              key="landscape-labels"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              style={{ pointerEvents: "none" }}
            >
              <div
                className="page-label-left"
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(160deg, #ffffff 0%, #ddeece 45%, #9eba8e 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                Caleb&apos;s
              </div>
              <div
                className="page-label-right"
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(20deg, #ffffff 0%, #d8edcc 50%, #8aab84 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                iPad
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* iPad wrapper: scale driven by motion value, 3D drag-to-rotate */}
        <div
          style={{
            perspective: 1200,
            perspectiveOrigin: "center center",
            position: "relative",
            zIndex: 10,
          }}
        >
          <motion.div
            onMouseDown={onIpadMouseDown}
            onTouchStart={onIpadTouchStart}
            style={{
              scale: scaleMotionValue,
              rotateX: springX,
              rotateY: springY,
              filter: dropShadow,
              cursor: isDragging3D ? "grabbing" : "grab",
              transformOrigin: "center center",
              position: "relative",
              zIndex: 10,
              flexShrink: 0,
              opacity: mounted ? 1 : 0,
              transition: "opacity 0.3s",
              ...(isPortrait
                ? {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 24,
                  }
                : {}),
            }}
          >
            {/* Portrait: "Caleb's" above */}
            <AnimatePresence>
              {isPortrait && !phoneSize && (
                <motion.div
                  key="portrait-label-top"
                  initial={{ opacity: 0, y: -32 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -32 }}
                  transition={{ type: "spring", stiffness: 280, damping: 26 }}
                  aria-hidden="true"
                  style={calebsPortraitStyle}
                >
                  Caleb&apos;s
                </motion.div>
              )}
            </AnimatePresence>

            {/* iPad frame + invisible resize handles */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <IPadFrame
                orientation={orientation}
                onPowerPress={handlePowerPress}
                size={phoneSize ?? undefined}
                bare={phoneSize !== null}
              >
                <HomeScreen
                  orientation={orientation}
                  onOpenApp={(id, origin) => {
                    setOpenOrigin(origin ?? null);
                    openAppById(id);
                  }}
                  locked={locked}
                  onUnlock={() => setLocked(false)}
                />

                {/* Persistently mounted Spotify with hover+wheel support */}
                <motion.div
                  ref={spotifyWrapperRef}
                  animate={
                    openApp === "spotify"
                      ? { scale: 1, opacity: 1, pointerEvents: "auto" as const }
                      : {
                          scale: 0.08,
                          opacity: 0,
                          pointerEvents: "none" as const,
                        }
                  }
                  initial={{
                    scale: 0.08,
                    opacity: 0,
                    pointerEvents: "none" as const,
                  }}
                  transition={{ type: "spring", stiffness: 480, damping: 36 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 10,
                    borderRadius: "inherit",
                    overflow: "hidden",
                  }}
                >
                  <div style={{ position: "absolute", inset: 0 }}>
                    <SpotifyApp
                      onClose={() => setOpenApp(null)}
                      orientation={orientation}
                    />
                  </div>
                  {/* Spotify home indicator */}
                  <div
                    onClick={() => setOpenApp(null)}
                    onWheel={() => setOpenApp(null)}
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: 28,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      zIndex: 20,
                      paddingBottom: 6,
                    }}
                  >
                    <motion.div
                      animate={{
                        scaleX: spotifyPillHovered ? 1.35 : 1,
                        opacity: spotifyPillHovered ? 0.9 : 0.45,
                      }}
                      whileTap={{ scaleX: 0.8 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                      style={{
                        width: 120,
                        height: 5,
                        borderRadius: 3,
                        background: "rgba(150,150,150,0.45)",
                        pointerEvents: "none",
                      }}
                    />
                  </div>
                </motion.div>

                <AnimatePresence>
                  {openApp && openApp !== "spotify" && (
                    <AppWindow
                      key={openApp}
                      appId={openApp}
                      onClose={() => setOpenApp(null)}
                      onOpenApp={openAppById}
                      origin={openOrigin}
                      orientation={orientation}
                    />
                  )}
                </AnimatePresence>

                {/* Visible search affordance: a hidden gesture nobody knows about is not a feature */}
                {!locked && !openApp && !screenOff && (
                  <button
                    onClick={() => setSpotlightOpen(true)}
                    aria-label="Search this iPad"
                    style={{
                      position: "absolute",
                      bottom: 96,
                      left: "50%",
                      transform: "translateX(-50%)",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      zIndex: 30,
                      border: "none",
                      cursor: "pointer",
                      borderRadius: 20,
                      padding: "6px 14px",
                      minHeight: 32,
                      background: "rgba(255,255,255,0.22)",
                      backdropFilter: "blur(14px)",
                      WebkitBackdropFilter: "blur(14px)",
                      color: "white",
                      fontSize: 13,
                      fontWeight: 500,
                      fontFamily: "-apple-system, sans-serif",
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="12"
                      height="12"
                      viewBox="0 0 18 18"
                      fill="none"
                    >
                      <circle
                        cx="7.8"
                        cy="7.8"
                        r="5.6"
                        stroke="white"
                        strokeWidth="2.2"
                      />
                      <path
                        d="M12 12l4 4"
                        stroke="white"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                    Search
                  </button>
                )}

                {/* Control Center opens from the top right corner, where iPadOS puts
                  it. A trackpad fires no touch events, so this has to be a real
                  target and not only a swipe. Only on the home screen: inside an
                  app this corner is the app's own buttons. */}
                {!locked && !screenOff && !openApp && (
                  <button
                    onClick={() => {
                      setSpotlightOpen(false);
                      setControlCenterOpen(true);
                    }}
                    aria-label="Open Control Center"
                    title="Control Center"
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      width: 132,
                      height: 34,
                      zIndex: 120,
                      border: "none",
                      background: "transparent",
                      cursor: "pointer",
                    }}
                  />
                )}

                {/* Notification Center lives in the other top corner, same reason:
                  a trackpad never fires the swipe. Home screen only, so it never
                  sits on an app's Back button. */}
                {!locked && !screenOff && !openApp && (
                  <button
                    onClick={() => {
                      setSpotlightOpen(false);
                      setControlCenterOpen(false);
                      setNotifCenterOpen(true);
                    }}
                    aria-label="Open Notification Center"
                    title="Notification Center"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: 132,
                      height: 34,
                      zIndex: 120,
                      border: "none",
                      background: "transparent",
                      cursor: "pointer",
                    }}
                  />
                )}

                <ScreenTimeNotice active={!locked && !screenOff} />

                {/* Brightness is real: it dims the screen the way the slider says it will */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 205,
                    pointerEvents: "none",
                    background: "#000",
                    opacity: 1 - brightness,
                    transition: "opacity 0.08s linear",
                  }}
                />

                <ControlCenter
                  open={controlCenterOpen}
                  onClose={() => setControlCenterOpen(false)}
                  brightness={brightness}
                  onBrightness={setBrightness}
                  onOpenSpotify={() => {
                    setControlCenterOpen(false);
                    setOpenApp("spotify");
                  }}
                />

                <NotificationCenter
                  open={notifCenterOpen}
                  onClose={() => setNotifCenterOpen(false)}
                  onOpenApp={openAppById}
                />

                <Spotlight
                  open={spotlightOpen}
                  onClose={() => setSpotlightOpen(false)}
                  onOpenApp={openAppById}
                />

                <AnimatePresence>
                  {screenOff && (
                    <motion.div
                      key="screen-off"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => {
                        setScreenOff(false);
                        setLocked(true);
                        setOpenApp(null);
                      }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "#000000",
                        zIndex: 100,
                        cursor: "pointer",
                      }}
                    />
                  )}
                </AnimatePresence>
              </IPadFrame>

              {/* Invisible resize handles: all 4 corners */}
              {(["tl", "tr", "bl", "br"] as const).map((corner) => (
                <div
                  key={corner}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    resizeDragRef.current = {
                      active: true,
                      startX: e.clientX,
                      startY: e.clientY,
                      startScale: scaleMotionValue.get(),
                      corner,
                    };
                  }}
                  style={{
                    position: "absolute",
                    ...(corner === "tl"
                      ? { top: -16, left: -16 }
                      : corner === "tr"
                        ? { top: -16, right: -16 }
                        : corner === "bl"
                          ? { bottom: -16, left: -16 }
                          : { bottom: -16, right: -16 }),
                    width: 32,
                    height: 32,
                    cursor:
                      corner === "tl" || corner === "br"
                        ? "nwse-resize"
                        : "nesw-resize",
                    zIndex: 20,
                  }}
                />
              ))}
            </div>

            {/* Portrait: "iPad" below */}
            <AnimatePresence>
              {isPortrait && !phoneSize && (
                <motion.div
                  key="portrait-label-bottom"
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 32 }}
                  transition={{ type: "spring", stiffness: 280, damping: 26 }}
                  aria-hidden="true"
                  style={iPadPortraitStyle}
                >
                  iPad
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </MotionConfig>
  );
}
