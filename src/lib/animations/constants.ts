// Animation duration constants (in milliseconds)
export const ANIMATION_DURATION = {
  MICRO: 100,      // 100ms - Micro interactions (hover states)
  MICRO_SLOW: 200, // 200ms - Slow micro interactions
  UI_FAST: 250,    // 250ms - Fast UI transitions
  UI_NORMAL: 350,  // 350ms - Normal UI transitions
  UI_SLOW: 500,    // 500ms - Slow UI transitions
  WORLD_FAST: 500,     // 500ms - Fast world transitions
  WORLD_NORMAL: 1000,  // 1000ms - Normal world transitions
  WORLD_SLOW: 1500,    // 1500ms - Slow world transitions
  CINEMATIC_FAST: 1500,   // 1500ms - Fast cinematic transitions
  CINEMATIC_NORMAL: 2500, // 2500ms - Normal cinematic transitions
  CINEMATIC_SLOW: 4000,   // 4000ms - Slow cinematic transitions
} as const;

// Animation easing functions
export const EASING = {
  LINEAR: [0, 0, 1, 1] as const,
  EASE_IN: [0.4, 0, 1, 1] as const,
  EASE_OUT: [0, 0, 0.2, 1] as const,
  EASE_IN_OUT: [0.4, 0, 0.2, 1] as const,
  EASE_CIRC_IN: [0.6, 0.04, 0.98, 0.335] as const,
  EASE_CIRC_OUT: [0.075, 0.82, 0.165, 1] as const,
  EASE_CIRC_IN_OUT: [0.785, 0.135, 0.15, 0.86] as const,
  EASE_BACK_IN: [0.6, -0.28, 0.735, 0.045] as const,
  EASE_BACK_OUT: [0.175, 0.885, 0.32, 1.275] as const,
  EASE_BACK_IN_OUT: [0.68, -0.55, 0.265, 1.55] as const,
} as const;

// Animation variants for common patterns
export const VARIANTS = {
  // Fade in/out
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  fadeOut: {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  },

  // Slide up
  slideUp: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },

  // Slide down
  slideDown: {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  },

  // Slide left
  slideLeft: {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
  },

  // Slide right
  slideRight: {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  },

  // Scale
  scale: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  },

  // Scale in
  scaleIn: {
    hidden: { scale: 0 },
    visible: { scale: 1 },
  },

  // Scale out
  scaleOut: {
    visible: { scale: 1 },
    hidden: { scale: 0 },
  },

  // Stagger children
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  },

  staggerItem: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
} as const;

// Preset animation configurations
export const PRESETS = {
  // Micro interactions
  hover: {
    duration: ANIMATION_DURATION.MICRO,
    ease: EASING.EASE_OUT,
  },
  tap: {
    duration: ANIMATION_DURATION.MICRO,
    ease: EASING.EASE_IN_OUT,
  },

  // UI transitions
  navLink: {
    duration: ANIMATION_DURATION.UI_FAST,
    ease: EASING.EASE_OUT,
  },
  modal: {
    duration: ANIMATION_DURATION.UI_NORMAL,
    ease: EASING.EASE_CIRC_OUT,
  },
  dropdown: {
    duration: ANIMATION_DURATION.UI_FAST,
    ease: EASING.EASE_OUT,
  },

  // Page transitions
  pageIn: {
    duration: ANIMATION_DURATION.UI_SLOW,
    ease: EASING.EASE_CIRC_OUT,
  },
  pageOut: {
    duration: ANIMATION_DURATION.UI_FAST,
    ease: EASING.EASE_IN,
  },

  // World transitions
  cameraMove: {
    duration: ANIMATION_DURATION.WORLD_NORMAL,
    ease: EASING.EASE_IN_OUT,
  },
  nodeFocus: {
    duration: ANIMATION_DURATION.WORLD_FAST,
    ease: EASING.EASE_OUT,
  },
  nodeSelect: {
    duration: ANIMATION_DURATION.UI_NORMAL,
    ease: EASING.EASE_BACK_OUT,
  },

  // Cinematic
  bootSequence: {
    duration: ANIMATION_DURATION.CINEMATIC_NORMAL,
    ease: EASING.EASE_IN_OUT,
  },
  achievementUnlock: {
    duration: ANIMATION_DURATION.CINEMATIC_FAST,
    ease: EASING.EASE_BACK_OUT,
  },
} as const;

// Check for reduced motion preference
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Get animation duration with reduced motion support
export function getDuration(
  normalDuration: number,
  reducedDuration: number = 0
): number {
  return prefersReducedMotion() ? reducedDuration : normalDuration;
}

// Get animation easing with reduced motion support
export function getEasing(
  normalEasing: readonly [number, number, number, number],
  reducedEasing: readonly [number, number, number, number] = EASING.LINEAR
): readonly [number, number, number, number] {
  return prefersReducedMotion() ? reducedEasing : normalEasing;
}
