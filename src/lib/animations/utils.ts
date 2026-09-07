import {
  ANIMATION_DURATION,
  EASING,
  VARIANTS,
  PRESETS,
  prefersReducedMotion,
  getDuration,
  getEasing,
} from "./constants";

// Create motion config with reduced motion support
export function createMotionConfig(
  duration: number = ANIMATION_DURATION.UI_NORMAL,
  easing: readonly [number, number, number, number] = EASING.EASE_OUT
) {
  return {
    duration: getDuration(duration),
    ease: getEasing(easing),
  };
}

// Create staggered animation for lists
export function createStaggerConfig(
  staggerDelay: number = 0.1,
  duration: number = ANIMATION_DURATION.UI_NORMAL
) {
  return {
    staggerChildren: prefersReducedMotion() ? 0 : staggerDelay,
    delayChildren: 0,
    duration: getDuration(duration),
  };
}

// Fade in animation
export function fadeIn(duration: number = ANIMATION_DURATION.UI_NORMAL) {
  return {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: createMotionConfig(duration),
  };
}

// Slide up animation
export function slideUp(duration: number = ANIMATION_DURATION.UI_NORMAL) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
    transition: createMotionConfig(duration),
  };
}

// Scale animation
export function scaleIn(duration: number = ANIMATION_DURATION.UI_NORMAL) {
  return {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
    transition: createMotionConfig(duration),
  };
}

// Hover animation config
export function getHoverAnimation() {
  if (prefersReducedMotion()) {
    return {};
  }
  return {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: PRESETS.hover,
  };
}

// Page transition config
export function getPageTransitionConfig() {
  return {
    initial: "hidden",
    animate: "visible",
    exit: "hidden",
    variants: VARIANTS.fadeIn,
    transition: createMotionConfig(ANIMATION_DURATION.UI_SLOW),
  };
}

// Staggered list config
export function getStaggeredConfig(staggerDelay: number = 0.1) {
  return {
    initial: "hidden",
    animate: "visible",
    variants: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: prefersReducedMotion() ? 0 : staggerDelay,
        },
      },
    },
  };
}

// Staggered item config
export function getStaggeredItemConfig() {
  return {
    variants: {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 },
    },
    transition: createMotionConfig(ANIMATION_DURATION.UI_NORMAL),
  };
}
