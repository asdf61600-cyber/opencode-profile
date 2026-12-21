export const TILT_PRESET = Object.freeze({
  LEFT: "left",
  RIGHT: "right",
  CENTER: "center",
  NONE: "none",
});

export const TILT_PRESET_OPTIONS = Object.freeze([
  TILT_PRESET.LEFT,
  TILT_PRESET.RIGHT,
  TILT_PRESET.CENTER,
  TILT_PRESET.NONE,
]);

export const DEFAULT_TILT_PRESET = TILT_PRESET.NONE;

const TILT_PRESET_ANIMATIONS = Object.freeze({
  [TILT_PRESET.LEFT]: Object.freeze({
    startX: 15,
    startY: 0,
    endX: 0,
    endY: 10,
  }),
  [TILT_PRESET.RIGHT]: Object.freeze({
    startX: -15,
    startY: 0,
    endX: 0,
    endY: 10,
  }),
  [TILT_PRESET.CENTER]: Object.freeze({
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 10,
  }),
  [TILT_PRESET.NONE]: Object.freeze({
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
  }),
});

export const normalizeTiltPreset = (value) => {
  const normalized = String(value ?? "")
    .trim()
    .toLowerCase();
  return TILT_PRESET_OPTIONS.includes(normalized)
    ? normalized
    : DEFAULT_TILT_PRESET;
};

export const getTiltAnimationByPreset = (value) =>
  TILT_PRESET_ANIMATIONS[normalizeTiltPreset(value)];
