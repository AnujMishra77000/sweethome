"use client";

import { Player } from "@lottiefiles/react-lottie-player";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

type MascotKind = "dog" | "cat" | "elephant";
type MascotMode = "fallback" | "lottie";

interface MascotState {
  kind: MascotKind;
  line: string;
}

const mascotStates: MascotState[] = [
  { kind: "dog", line: "Admissions are open. Let's plan a quick visit." },
  { kind: "cat", line: "Play, creativity, and confidence grow here every day." },
  { kind: "elephant", line: "Safe campus, caring teachers, happy learning." }
];

const mascotAnimationSrc = "/animations/preschool-mascot.json";

const loop = {
  duration: 2.8,
  repeat: Number.POSITIVE_INFINITY,
  ease: "easeInOut" as const
};

const DogDancer = () => {
  return (
    <motion.svg viewBox="0 0 220 220" className="h-full w-full" role="img" aria-label="Dancing dog mascot">
      <ellipse cx="110" cy="198" rx="58" ry="9" fill="#7dbf63" opacity="0.35" />

      <motion.g style={{ transformOrigin: "172px 128px" }} animate={{ rotate: [-14, 16, -14] }} transition={loop}>
        <path d="M154 130c16 2 30 8 38 20" stroke="#8f5e42" strokeWidth="10" strokeLinecap="round" />
      </motion.g>

      <motion.g animate={{ y: [0, -6, 0], rotate: [0, 1.8, 0] }} transition={{ ...loop, duration: 2.4 }}>
        <ellipse cx="110" cy="138" rx="54" ry="46" fill="#f8c89b" />
        <ellipse cx="110" cy="132" rx="46" ry="34" fill="#f4bb86" />

        <motion.ellipse
          cx="78"
          cy="92"
          rx="18"
          ry="26"
          fill="#df9a66"
          style={{ transformOrigin: "78px 92px" }}
          animate={{ rotate: [-8, 10, -8] }}
          transition={{ ...loop, duration: 2.6 }}
        />
        <motion.ellipse
          cx="142"
          cy="92"
          rx="18"
          ry="26"
          fill="#df9a66"
          style={{ transformOrigin: "142px 92px" }}
          animate={{ rotate: [8, -10, 8] }}
          transition={{ ...loop, duration: 2.6 }}
        />

        <ellipse cx="110" cy="120" rx="34" ry="24" fill="#ffe6cf" />
        <circle cx="93" cy="114" r="5" fill="#1e293b" />
        <circle cx="127" cy="114" r="5" fill="#1e293b" />
        <ellipse cx="110" cy="124" rx="6" ry="5" fill="#1e293b" />
        <path d="M101 134c4 4 14 4 18 0" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="85" cy="126" r="4" fill="#f39eb3" opacity="0.85" />
        <circle cx="135" cy="126" r="4" fill="#f39eb3" opacity="0.85" />
      </motion.g>

      <motion.g animate={{ y: [0, 6, 0, -3, 0] }} transition={{ ...loop, duration: 2.2 }}>
        <rect x="78" y="160" width="16" height="26" rx="8" fill="#df9a66" />
        <rect x="126" y="160" width="16" height="26" rx="8" fill="#df9a66" />
      </motion.g>
    </motion.svg>
  );
};

const CatDancer = () => {
  return (
    <motion.svg viewBox="0 0 220 220" className="h-full w-full" role="img" aria-label="Dancing cat mascot">
      <ellipse cx="110" cy="198" rx="56" ry="9" fill="#7dbf63" opacity="0.35" />

      <motion.g style={{ transformOrigin: "165px 132px" }} animate={{ rotate: [18, -18, 18] }} transition={{ ...loop, duration: 2.6 }}>
        <path d="M148 140c12 0 24 8 30 22" stroke="#c9925f" strokeWidth="9" strokeLinecap="round" />
      </motion.g>

      <motion.g animate={{ y: [0, -7, 0], rotate: [0, -2, 0] }} transition={{ ...loop, duration: 2.4 }}>
        <path d="M92 78l18 20H76z" fill="#f6bfcb" />
        <path d="M128 78l-18 20h34z" fill="#f6bfcb" />

        <ellipse cx="110" cy="136" rx="50" ry="44" fill="#ffdcb0" />
        <ellipse cx="110" cy="130" rx="42" ry="32" fill="#ffd19d" />
        <ellipse cx="110" cy="142" rx="24" ry="16" fill="#fff2de" />

        <circle cx="94" cy="128" r="5" fill="#1e293b" />
        <circle cx="126" cy="128" r="5" fill="#1e293b" />
        <path d="M103 136c4 4 10 4 14 0" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M95 140h-18M95 146h-18M125 140h18M125 146h18" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />

        <circle cx="88" cy="140" r="4" fill="#f39eb3" opacity="0.85" />
        <circle cx="132" cy="140" r="4" fill="#f39eb3" opacity="0.85" />
      </motion.g>

      <motion.g animate={{ y: [0, 6, 0, -3, 0] }} transition={{ ...loop, duration: 2.25 }}>
        <rect x="82" y="164" width="14" height="24" rx="7" fill="#f5b87d" />
        <rect x="124" y="164" width="14" height="24" rx="7" fill="#f5b87d" />
      </motion.g>
    </motion.svg>
  );
};

const ElephantDancer = () => {
  return (
    <motion.svg viewBox="0 0 220 220" className="h-full w-full" role="img" aria-label="Dancing elephant mascot">
      <ellipse cx="110" cy="198" rx="60" ry="9" fill="#7dbf63" opacity="0.35" />

      <motion.g animate={{ y: [0, -6, 0], rotate: [0, 1.4, 0] }} transition={{ ...loop, duration: 2.45 }}>
        <ellipse cx="76" cy="132" rx="27" ry="31" fill="#c8d7fb" />
        <ellipse cx="144" cy="132" rx="27" ry="31" fill="#c8d7fb" />
        <ellipse cx="110" cy="132" rx="50" ry="46" fill="#aec2f3" />
        <ellipse cx="110" cy="128" rx="40" ry="30" fill="#9db4ea" />

        <motion.g style={{ transformOrigin: "110px 142px" }} animate={{ rotate: [-8, 10, -8] }} transition={{ ...loop, duration: 2.2 }}>
          <ellipse cx="110" cy="151" rx="11" ry="22" fill="#97aee8" />
          <ellipse cx="110" cy="173" rx="8" ry="5" fill="#839cdb" />
        </motion.g>

        <circle cx="95" cy="128" r="5" fill="#1e293b" />
        <circle cx="125" cy="128" r="5" fill="#1e293b" />
        <ellipse cx="110" cy="141" rx="21" ry="13" fill="#dfe8ff" />
        <circle cx="103" cy="140" r="2" fill="#1e293b" />
        <circle cx="117" cy="140" r="2" fill="#1e293b" />
        <circle cx="88" cy="140" r="4" fill="#f39eb3" opacity="0.75" />
        <circle cx="132" cy="140" r="4" fill="#f39eb3" opacity="0.75" />
      </motion.g>

      <motion.g animate={{ y: [0, 6, 0, -3, 0] }} transition={{ ...loop, duration: 2.2 }}>
        <rect x="84" y="164" width="15" height="24" rx="7" fill="#a2b8ec" />
        <rect x="121" y="164" width="15" height="24" rx="7" fill="#a2b8ec" />
      </motion.g>
    </motion.svg>
  );
};

const renderMascot = (kind: MascotKind) => {
  if (kind === "dog") return <DogDancer />;
  if (kind === "cat") return <CatDancer />;
  return <ElephantDancer />;
};

export const AnimalAssistant = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(true);
  const [mascotMode, setMascotMode] = useState<MascotMode>("fallback");

  const active = mascotStates[activeIndex];

  useEffect(() => {
    let mounted = true;

    fetch(mascotAnimationSrc)
      .then((response) => {
        if (mounted && response.ok) {
          setMascotMode("lottie");
        }
      })
      .catch(() => {
        if (mounted) {
          setMascotMode("fallback");
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const switcher = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % mascotStates.length);
    }, 8200);

    return () => window.clearInterval(switcher);
  }, []);

  useEffect(() => {
    setShowBubble(true);
    const timeout = window.setTimeout(() => setShowBubble(false), 3600);

    return () => window.clearTimeout(timeout);
  }, [activeIndex]);

  return (
    <motion.div
      className="pointer-events-none fixed bottom-2 right-2 z-40 sm:bottom-5 sm:right-5"
      initial={{ opacity: 0, scale: 0.82, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      aria-hidden="true"
    >
      <AnimatePresence mode="wait">
        {showBubble ? (
          <motion.div
            key={`${active.kind}-bubble`}
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.26 }}
            className="absolute -top-14 right-0 hidden max-w-[230px] rounded-2xl border border-white/85 bg-white/94 px-3 py-2 text-xs font-semibold leading-tight text-slate-700 shadow-soft sm:block"
          >
            {active.line}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        className="relative h-20 w-20 overflow-hidden rounded-[1.4rem] border border-white/90 bg-gradient-to-b from-white to-sky-50 p-1.5 shadow-card backdrop-blur-sm sm:h-28 sm:w-28"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <motion.div
          key={mascotMode === "lottie" ? "lottie" : active.kind}
          className="h-full w-full"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.28 }}
        >
          {mascotMode === "lottie" ? (
            <Player
              autoplay
              loop
              keepLastFrame={false}
              src={mascotAnimationSrc}
              className="h-full w-full"
              style={{ width: "100%", height: "100%" }}
            />
          ) : (
            renderMascot(active.kind)
          )}
        </motion.div>

        <motion.span
          className="absolute bottom-1 right-1 inline-flex h-2.5 w-2.5 rounded-full bg-leaf-500"
          animate={{ scale: [1, 1.35, 1], opacity: [0.9, 0.5, 0.9] }}
          transition={{ duration: 1.3, repeat: Number.POSITIVE_INFINITY }}
        />
      </motion.div>
    </motion.div>
  );
};
