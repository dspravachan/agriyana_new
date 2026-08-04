"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STORAGE_KEY = "agriyana_intro_seen";

/* ── Micro dust / pollen particles ─────────────────────────────── */
const DUST = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 4.3 + 6) % 94}%`,
  delay: i * 0.35 + 0.5,
  size: 1.5 + (i % 3) * 0.8,
  duration: 7 + (i % 6),
  drift: (i % 2 === 0 ? 1 : -1) * (8 + (i % 12)),
}));

/* ── Silhouette tree shapes (right side) ────────────────────────── */
const TREE_POSITIONS = [88, 80, 93, 75, 97];

/* ── Lens-flare artifacts ────────────────────────────────────────── */
const FLARES = [
  { id: 1, size: 18, offsetX: 38, offsetY: -22, opacity: 0.18, color: "rgba(255,200,100,0.5)" },
  { id: 2, size: 8,  offsetX: 80, offsetY: -48, opacity: 0.12, color: "rgba(200,160,255,0.4)" },
  { id: 3, size: 14, offsetX: -55, offsetY: 30, opacity: 0.10, color: "rgba(120,200,255,0.3)" },
];

const BIRDS = [
  { id: 1, top: "26%", delay: 1.0, scale: 1.0 },
  { id: 2, top: "21%", delay: 1.9, scale: 0.65 },
  { id: 3, top: "30%", delay: 2.8, scale: 0.75 },
  { id: 4, top: "24%", delay: 3.5, scale: 0.5 },
];

/* ── Crepuscular ray angles fanning from sun ─────────────────────── */
const RAY_ANGLES = [-60, -42, -28, -14, 0, 14, 28, 42, 60];

export default function SunriseIntro({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<"pre" | "rising" | "golden" | "logo" | "done">("pre");

  const finish = useCallback(() => {
    setPhase("done");
    localStorage.setItem(STORAGE_KEY, "1");
    setTimeout(onComplete, 900);
  }, [onComplete]);

  useEffect(() => {
    const seen = localStorage.getItem(STORAGE_KEY);
    if (seen) { onComplete(); return; }
    setVisible(true);

    const timers = [
      setTimeout(() => setPhase("rising"),  700),
      setTimeout(() => setPhase("golden"), 1800),
      setTimeout(() => setPhase("logo"),   2800),
      setTimeout(() => finish(),            4600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [finish, onComplete]);

  if (!visible) return null;

  const isGolden = phase === "golden" || phase === "logo";
  const isRising = phase === "rising";
  const isLogo   = phase === "logo";

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[9999] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          aria-label="Agriyana cinematic sunrise opening"
          role="presentation"
        >
          {/* ══════════════════════════════════════════════════════════
              SKY — physically-correct atmospheric scattering gradient
              Night deep indigo → deep blue → twilight cyan → horizon orange
          ══════════════════════════════════════════════════════════ */}
          <motion.div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, #020510 0%, #04091a 35%, #0a1228 65%, #12080a 100%)" }}
            animate={{
              background: isGolden
                ? "linear-gradient(to bottom, #05152e 0%, #0d2546 18%, #1a3a60 32%, #4a6fa0 45%, #c77b28 60%, #e8952a 72%, #f2c26a 83%, #fce8a0 92%, #fff4c2 100%)"
                : isRising
                ? "linear-gradient(to bottom, #030d1e 0%, #061526 22%, #0e2240 40%, #2a3a5a 55%, #7a4420 70%, #c4680a 82%, #e89010 92%, #f5c040 100%)"
                : "linear-gradient(to bottom, #020510 0%, #04091a 35%, #0a1228 65%, #12080a 100%)",
            }}
            transition={{ duration: 1.8, ease: [0.25, 0.1, 0.25, 1] }}
          />

          {/* ══════════════════════════════════════════════════════════
              STARS — twinkle and fade out as dawn rises
          ══════════════════════════════════════════════════════════ */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: isGolden ? 0 : isRising ? 0.25 : 0.9 }}
            transition={{ duration: 2.0 }}
          >
            {Array.from({ length: 55 }, (_, i) => {
              const size = i % 5 === 0 ? 2 : i % 3 === 0 ? 1.5 : 1;
              return (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-white"
                  style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    left: `${(i * 6.71 + 4) % 96}%`,
                    top: `${(i * 3.83 + 1) % 48}%`,
                    opacity: 0.15 + (i % 5) * 0.14,
                  }}
                  animate={{ opacity: [0.15 + (i % 5) * 0.14, 0.9, 0.15 + (i % 5) * 0.14] }}
                  transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.07 }}
                />
              );
            })}
          </motion.div>

          {/* ══════════════════════════════════════════════════════════
              VOLUMETRIC CREPUSCULAR RAYS — fan of light god-rays
              These appear from behind the horizon before the sun disk
          ══════════════════════════════════════════════════════════ */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              bottom: "30%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "1px",
              height: "1px",
              overflow: "visible",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: isGolden ? 0.55 : isRising ? 0.25 : 0 }}
            transition={{ duration: 2.0 }}
          >
            {RAY_ANGLES.map((angle, i) => {
              const isCenter = Math.abs(angle) < 5;
              const rayLength = isCenter ? 70 : 60 - Math.abs(angle) * 0.3;
              const rayWidth = isCenter ? 180 : 120 - Math.abs(angle) * 0.8;
              return (
                <motion.div
                  key={i}
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: "50%",
                    width: `${rayWidth}px`,
                    height: `${rayLength}vh`,
                    marginLeft: `-${rayWidth / 2}px`,
                    transformOrigin: "50% 100%",
                    rotate: `${angle}deg`,
                    background: `linear-gradient(to top,
                      rgba(255, 210, 80, 0.22) 0%,
                      rgba(255, 180, 50, 0.10) 40%,
                      rgba(255, 150, 20, 0.03) 75%,
                      transparent 100%)`,
                    filter: "blur(18px)",
                    mixBlendMode: "screen",
                  }}
                  initial={{ scaleY: 0, opacity: 0 }}
                  animate={{
                    scaleY: isGolden ? 1 : isRising ? 0.5 : 0,
                    opacity: isGolden ? 1 : isRising ? 0.4 : 0,
                  }}
                  transition={{
                    duration: 2.2,
                    delay: i * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              );
            })}
          </motion.div>

          {/* ══════════════════════════════════════════════════════════
              ATMOSPHERIC HORIZON HAZE — wide elliptical glow band
          ══════════════════════════════════════════════════════════ */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              bottom: "26%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "110vw",
              height: "180px",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: isGolden ? 1 : isRising ? 0.55 : 0 }}
            transition={{ duration: 2.5 }}
          >
            <div style={{
              width: "100%",
              height: "100%",
              background: "radial-gradient(ellipse 80% 60% at 50% 90%, rgba(240,140,10,0.55) 0%, rgba(220,100,10,0.22) 45%, transparent 80%)",
              filter: "blur(6px)",
            }} />
          </motion.div>

          {/* ══════════════════════════════════════════════════════════
              SUN DISK — photorealistic limb-darkened solar body
          ══════════════════════════════════════════════════════════ */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              width: "100px",
              height: "100px",
              bottom: "30%",
              left: "50%",
              x: "-50%",
            }}
            initial={{ opacity: 0, y: 90, scale: 0.3 }}
            animate={{
              opacity: isRising || isGolden || isLogo ? 1 : 0,
              y: isGolden || isLogo ? 0 : isRising ? 40 : 90,
              scale: isGolden || isLogo ? 1 : isRising ? 0.75 : 0.3,
            }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Outermost corona — very soft, large diffuse glow */}
            <div style={{
              position: "absolute",
              inset: "-160%",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,200,60,0.08) 0%, rgba(240,140,20,0.04) 40%, transparent 70%)",
              filter: "blur(28px)",
            }} />

            {/* Outer atmospheric corona ring */}
            <div style={{
              position: "absolute",
              inset: "-80%",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,200,80,0.18) 0%, rgba(230,130,20,0.10) 45%, transparent 72%)",
              filter: "blur(16px)",
            }} />

            {/* Inner warm halo */}
            <div style={{
              position: "absolute",
              inset: "-40%",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,230,120,0.35) 0%, rgba(240,160,40,0.15) 50%, transparent 75%)",
              filter: "blur(8px)",
            }} />

            {/* ── Main solar disk — limb darkening effect ─── */}
            {/* The sun is NOT uniformly bright; the center is
                near-white, the limb (edge) is noticeably deeper orange. */}
            <div style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background: `radial-gradient(circle at 48% 45%,
                #fffef0 0%,
                #fff8c0 12%,
                #ffe88a 26%,
                #ffd050 40%,
                #ffb830 54%,
                #f09010 68%,
                #d87010 80%,
                #c05808 92%,
                #a84808 100%)`,
              boxShadow: `
                0 0 0 2px rgba(255, 220, 100, 0.25),
                0 0 18px 6px rgba(255, 180, 50, 0.55),
                0 0 45px 15px rgba(230, 130, 20, 0.30),
                0 0 90px 30px rgba(200, 100, 10, 0.15)
              `,
            }} />

            {/* Solar surface texture — subtle granulation */}
            <div style={{
              position: "absolute",
              inset: "8%",
              borderRadius: "50%",
              background: `radial-gradient(ellipse 60% 55% at 42% 40%,
                rgba(255,255,240,0.22) 0%,
                transparent 65%)`,
              mixBlendMode: "screen",
            }} />

            {/* Lens flare artifacts */}
            {FLARES.map(f => (
              <div
                key={f.id}
                style={{
                  position: "absolute",
                  width: `${f.size}px`,
                  height: `${f.size}px`,
                  borderRadius: "50%",
                  background: f.color,
                  left: `calc(50% + ${f.offsetX}px - ${f.size / 2}px)`,
                  top: `calc(50% + ${f.offsetY}px - ${f.size / 2}px)`,
                  filter: "blur(3px)",
                  opacity: isGolden ? f.opacity : 0,
                  transition: "opacity 1.5s ease",
                }}
              />
            ))}
          </motion.div>

          {/* ══════════════════════════════════════════════════════════
              HEAT SHIMMER BAND — atmospheric distortion near horizon
          ══════════════════════════════════════════════════════════ */}
          <motion.div
            className="absolute pointer-events-none"
            style={{ bottom: "29%", left: 0, right: 0, height: "28px" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: isGolden ? 0.5 : 0 }}
            transition={{ duration: 2.0, delay: 0.4 }}
          >
            <div style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(to top, rgba(255,200,80,0.18), transparent)",
              filter: "blur(12px)",
            }} />
          </motion.div>

          {/* ══════════════════════════════════════════════════════════
              MORNING MIST — low-lying fog over fields, fades at dawn
          ══════════════════════════════════════════════════════════ */}
          <motion.div
            className="absolute pointer-events-none"
            style={{ bottom: "22%", left: 0, right: 0, height: "100px" }}
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 3.5, delay: 0.5, ease: "easeIn" }}
          >
            <div style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(to top, rgba(180, 210, 200, 0.30), rgba(200,228,210,0.10), transparent)",
              filter: "blur(14px)",
            }} />
          </motion.div>

          {/* ══════════════════════════════════════════════════════════
              LANDSCAPE SILHOUETTE — multi-layer parallax hills & trees
          ══════════════════════════════════════════════════════════ */}
          <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
            <svg
              viewBox="0 0 1440 360"
              preserveAspectRatio="none"
              className="w-full"
              style={{ height: "40vh", display: "block" }}
            >
              {/* Distant mountain range */}
              <motion.path
                d="M0,240 C60,200 140,180 200,190 C260,200 320,170 400,165 C480,160 560,175 640,168 C720,162 800,145 880,155 C960,165 1040,148 1120,158 C1200,168 1320,155 1440,165 L1440,360 L0,360 Z"
                initial={{ fill: "#050e06" }}
                animate={{ fill: isGolden ? "#0f2010" : "#050e06" }}
                transition={{ duration: 2.0 }}
              />
              {/* Mid hills */}
              <motion.path
                d="M0,270 C90,248 200,255 300,262 C400,270 480,238 580,250 C680,262 780,252 880,260 C980,268 1100,248 1200,256 C1300,265 1380,250 1440,258 L1440,360 L0,360 Z"
                initial={{ fill: "#030a04" }}
                animate={{ fill: isGolden ? "#0a1a0b" : "#030a04" }}
                transition={{ duration: 2.0 }}
              />
              {/* Foreground ground */}
              <motion.path
                d="M0,300 Q180,286 360,295 Q540,304 720,290 Q900,276 1080,292 Q1260,308 1440,292 L1440,360 L0,360 Z"
                initial={{ fill: "#020803" }}
                animate={{ fill: isGolden ? "#071209" : "#020803" }}
                transition={{ duration: 2.0 }}
              />

              {/* Tree silhouettes — right-side cluster */}
              {TREE_POSITIONS.map((x, i) => {
                const h = 55 + (i % 3) * 15;
                const w = 18 + (i % 3) * 6;
                const baseY = 300 - h;
                return (
                  <motion.g key={i}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: isGolden ? 0.85 : 0.4 }}
                    transition={{ duration: 1.5 }}
                  >
                    {/* Trunk */}
                    <rect
                      x={`${x - 1}%`} y={`${baseY + h * 0.55}`}
                      width="3" height={`${h * 0.45}`}
                      fill="#020803"
                    />
                    {/* Canopy — multiple overlapping ellipses for organic look */}
                    <ellipse cx={`${x}%`} cy={baseY + h * 0.35} rx={w} ry={h * 0.45} fill="#020e04" />
                    <ellipse cx={`${x + 0.5}%`} cy={baseY + h * 0.2} rx={w * 0.7} ry={h * 0.32} fill="#010a02" />
                  </motion.g>
                );
              })}

              {/* Left-side single large tree */}
              <motion.g
                initial={{ opacity: 0.4 }}
                animate={{ opacity: isGolden ? 0.85 : 0.4 }}
                transition={{ duration: 1.5 }}
              >
                <rect x="8%" y="218" width="4" height="82" fill="#020803" />
                <ellipse cx="8.2%" cy="200" rx="26" ry="38" fill="#020e04" />
                <ellipse cx="8.5%" cy="178" rx="18" ry="28" fill="#010a02" />
              </motion.g>
            </svg>
          </div>

          {/* ══════════════════════════════════════════════════════════
              BIRDS — minimal realistic silhouettes
          ══════════════════════════════════════════════════════════ */}
          {isGolden && BIRDS.map(bird => (
            <motion.div
              key={bird.id}
              className="absolute pointer-events-none"
              style={{ top: bird.top }}
              initial={{ x: "-12vw", opacity: 0 }}
              animate={{ x: "112vw", opacity: [0, 0.7, 0.7, 0] }}
              transition={{ duration: 5 + bird.delay * 0.5, delay: bird.delay, ease: "linear" }}
            >
              {/* Realistic bird silhouette — two swept wings */}
              <svg
                width={`${28 * bird.scale}`}
                height={`${12 * bird.scale}`}
                viewBox="0 0 28 12"
                fill="none"
              >
                <path
                  d="M14 7 C11 4 7 1.5 3 3 C1.5 3.5 0 5 0 5 C3 4 7 5.5 10 8 C11 8.5 13 9 14 9 C15 9 17 8.5 18 8 C21 5.5 25 4 28 5 C28 5 26.5 3.5 25 3 C21 1.5 17 4 14 7Z"
                  fill="rgba(50,20,5,0.65)"
                />
              </svg>
            </motion.div>
          ))}

          {/* ══════════════════════════════════════════════════════════
              ATMOSPHERIC DUST PARTICLES — floating micro specks
          ══════════════════════════════════════════════════════════ */}
          {isGolden && DUST.map(p => (
            <motion.div
              key={p.id}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: p.left,
                bottom: "30%",
                width: `${p.size}px`,
                height: `${p.size}px`,
                background: `radial-gradient(circle, rgba(255,210,80,0.85), rgba(230,140,20,0.3))`,
                boxShadow: "0 0 3px rgba(255,200,60,0.4)",
              }}
              initial={{ y: 0, opacity: 0, x: 0 }}
              animate={{
                y: [-5, -70, -130],
                x: [0, p.drift * 0.5, p.drift],
                opacity: [0, 0.75, 0],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: "easeOut",
                repeat: Infinity,
                repeatDelay: p.delay * 0.8,
              }}
            />
          ))}

          {/* ══════════════════════════════════════════════════════════
              LOGO & BRAND — revealed last
          ══════════════════════════════════════════════════════════ */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 pointer-events-none"
            style={{ paddingBottom: "12vh" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: isLogo ? 1 : 0 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
          >
            {/* Logo mark */}
            <motion.div
              initial={{ scale: 0.6, y: 24 }}
              animate={{ scale: isLogo ? 1 : 0.6, y: isLogo ? 0 : 24 }}
              transition={{ duration: 0.9, type: "spring", stiffness: 110, damping: 14 }}
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.04))",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.28)",
                boxShadow: "0 8px 32px rgba(212,130,10,0.35), 0 0 0 1px rgba(255,200,80,0.12)",
              }}
            >
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-[#f0bc60]">
                <path d="M 50 12 L 15 88 L 32 88 L 50 48 L 68 88 L 85 88 L 50 12 Z" fill="currentColor" />
                <path d="M 36 68 L 64 68 L 50 38 Z" fill="#030d1e" />
                <rect x="34" y="66" width="32" height="6" fill="currentColor" rx="1" />
              </svg>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: isLogo ? 1 : 0, y: isLogo ? 0 : 18 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-center"
            >
              <div
                className="font-serif font-bold text-4xl text-white tracking-tight"
                style={{ textShadow: "0 2px 24px rgba(212,130,10,0.55), 0 1px 0 rgba(0,0,0,0.3)" }}
              >
                Agriyana
              </div>
              <div className="text-xs font-bold tracking-[0.25em] uppercase text-[#f0bc60] mt-1.5"
                style={{ textShadow: "0 1px 8px rgba(212,130,10,0.4)" }}>
                Roots To Routes. Go!
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: isLogo ? 0.65 : 0, scaleX: isLogo ? 1 : 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="w-28 h-px"
              style={{ background: "linear-gradient(to right, transparent, rgba(240,188,96,0.9), transparent)" }}
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: isLogo ? 0.8 : 0, y: isLogo ? 0 : 12 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="text-white/80 text-sm font-light tracking-widest uppercase"
              style={{ letterSpacing: "0.22em" }}
            >
              Where Nature Begins
            </motion.p>
          </motion.div>

          {/* ══════════════════════════════════════════════════════════
              SKIP BUTTON
          ══════════════════════════════════════════════════════════ */}
          <motion.button
            onClick={finish}
            className="absolute top-6 right-6 px-4 py-2 text-xs font-semibold text-white/50 hover:text-white/90 tracking-widest uppercase transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            aria-label="Skip intro"
          >
            Skip →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
