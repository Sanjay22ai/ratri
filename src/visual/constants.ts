export const RATRI_COLORS = {
  background: "#050506",

  stone: {
    deep: "#171311",
    dark: "#25211d",
    mid: "#29231f",
    light: "#40362e",
  },

  copper: "#8f5a36",

  moon: {
    light: "#aeb8d0",
    soft: "#c4cadb",
    surface: "#d8d3c5",
  },

  fire: {
    core: "#fff0bd",
    flame: "#ffbd68",
    glow: "#d88942",
  },

  atmosphere: {
    fog: "#080707",
    mist: "#8b8276",
  },

  stars: "#d8d1c2",
} as const;

export const RATRI_RENDER = {
  shadowMapSize: 2048,

  toneMappingExposure: 0.9,

  fog: {
    initialDensity: 0.018,
    finalDensity: 0.028,
  },

  ambient: {
    color: "#342b25",
    intensity: 0.7,
  },

  moon: {
    color: "#b7bfd6",
    intensity: 1.35,
  },

  architecturalFill: {
    color: "#a96d3d",
    intensity: 0.65,
  },
} as const;