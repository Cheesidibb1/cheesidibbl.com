"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ANIMATION_DURATION, EASING, prefersReducedMotion, getDuration, getEasing } from "@/lib/animations/constants";

const bootSteps = [
  "CHEESIDIBBL SYSTEM",
  "",
  "INITIALIZING...",
  "",
  "[OK] CORE",
  "[OK] PROJECTS",
  "[OK] EXPERIMENTS",
  "[OK] WORLD",
  "[OK] ARCHIVE",
  "",
  "SYSTEM ONLINE",
];

export default function BootSequence() {
  const [currentStep, setCurrentStep] = useState(0);
  const [complete, setComplete] = useState<boolean>(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return localStorage.getItem("hasSeenBoot") === "true";
  });

  useEffect(() => {
    if (complete) {
      return;
    }

    const stepDelay = prefersReducedMotion() ? 50 : 150;
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= bootSteps.length - 1) {
          clearInterval(interval);
          localStorage.setItem("hasSeenBoot", "true");
          setComplete(true);
          return prev;
        }
        return prev + 1;
      });
    }, stepDelay);

    return () => clearInterval(interval);
  }, [complete]);

  // Skip on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setComplete(true);
        localStorage.setItem("hasSeenBoot", "true");
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  if (complete) return null;

  const shouldAnimate = !prefersReducedMotion();

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: getDuration(ANIMATION_DURATION.UI_NORMAL, 0),
          ease: getEasing(EASING.EASE_OUT, EASING.LINEAR),
        }}
        className="font-mono text-green-500 text-lg sm:text-xl"
      >
        {bootSteps.slice(0, currentStep + 1).map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: shouldAnimate ? -10 : 0 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: shouldAnimate ? index * 0.05 : 0,
              duration: getDuration(ANIMATION_DURATION.MICRO, 0),
              ease: getEasing(EASING.EASE_OUT, EASING.LINEAR),
            }}
            className="mb-1"
          >
            {step}
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: shouldAnimate ? (currentStep + 1) * 0.05 : 0,
            duration: getDuration(ANIMATION_DURATION.UI_FAST, 0),
          }}
          className="mt-4 text-sm text-zinc-500"
        >
          Press ESC to skip
        </motion.div>
      </motion.div>
    </div>
  );
}
