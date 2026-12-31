/** Phones and small windows get fewer blades of grass and thinner fur. */
export const isSmallDevice = () => window.matchMedia('(pointer: coarse), (max-width: 700px)').matches

export const wantsLessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
