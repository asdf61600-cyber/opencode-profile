export const BASELINE_TILT_FPS = 30;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const lerp = (start, end, progress) => start + (end - start) * progress;
const normalizeEasingKey = (value) =>
  String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[-_\s]+/g, "");

const getSafeNumber = (value, fallback) => {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return fallback;
  }
  return value;
};

const getSafePositiveNumber = (value, fallback) =>
  Math.max(0.0001, getSafeNumber(value, fallback));

const getSafePositiveInt = (value, fallback) =>
  Math.max(1, Math.round(getSafePositiveNumber(value, fallback)));

const getSafeNonNegativeInt = (value, fallback) =>
  Math.max(0, Math.round(getSafeNumber(value, fallback)));

export const DEFAULT_TILT_ANIMATION = Object.freeze({
  enabled: true,
  max: 20,
  perspective: 600,
  speed: 0,
  easing: "easeOutCubic",
  scale: 1,
  startX: 15,
  startY: 0,
  endX: 0,
  endY: 10,
  durationRatio: 1,
});

const applyEasing = (progress, easing) => {
  const p = clamp(progress, 0, 1);
  const key = normalizeEasingKey(easing);

  switch (key) {
    case "":
    case "linear":
      return p;
    case "easeinquad":
      return p * p;
    case "easeoutquad":
      return 1 - (1 - p) * (1 - p);
    case "easeinoutquad":
      return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    case "easeincubic":
      return p * p * p;
    case "easeoutcubic":
      return 1 - Math.pow(1 - p, 3);
    case "easeinout":
    case "easeinoutcubic":
      return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    case "easeinsine":
      return 1 - Math.cos((p * Math.PI) / 2);
    case "easeoutsine":
      return Math.sin((p * Math.PI) / 2);
    case "easeinoutsine":
      return -(Math.cos(Math.PI * p) - 1) / 2;
    default:
      return p;
  }
};

export const normalizeTiltAnimationConfig = (config = {}) => {
  const merged = {
    ...DEFAULT_TILT_ANIMATION,
    ...(config || {}),
  };
  const startConfig =
    merged.start && typeof merged.start === "object" ? merged.start : null;
  const endConfig = merged.end && typeof merged.end === "object" ? merged.end : null;
  const normalizedMax = clamp(
    getSafeNumber(merged.max, DEFAULT_TILT_ANIMATION.max),
    0.1,
    45
  );
  const getAngle = (value, fallback) =>
    clamp(getSafeNumber(value, fallback), -normalizedMax, normalizedMax);
  const rawDurationRatio =
    merged.durationRatio ??
    merged.ratio ??
    DEFAULT_TILT_ANIMATION.durationRatio;

  return {
    enabled: Boolean(merged.enabled),
    max: normalizedMax,
    perspective: clamp(
      getSafePositiveInt(merged.perspective, DEFAULT_TILT_ANIMATION.perspective),
      100,
      5000
    ),
    speed: clamp(
      getSafeNonNegativeInt(merged.speed, DEFAULT_TILT_ANIMATION.speed),
      0,
      2000
    ),
    easing:
      typeof merged.easing === "string" && merged.easing.trim().length > 0
        ? merged.easing.trim()
        : DEFAULT_TILT_ANIMATION.easing,
    scale: 1,
    startX: getAngle(
      startConfig?.x ?? merged.startX,
      DEFAULT_TILT_ANIMATION.startX
    ),
    startY: getAngle(
      startConfig?.y ?? merged.startY,
      DEFAULT_TILT_ANIMATION.startY
    ),
    endX: getAngle(endConfig?.x ?? merged.endX, DEFAULT_TILT_ANIMATION.endX),
    endY: getAngle(endConfig?.y ?? merged.endY, DEFAULT_TILT_ANIMATION.endY),
    durationRatio: clamp(
      getSafeNumber(rawDurationRatio, DEFAULT_TILT_ANIMATION.durationRatio),
      0,
      1
    ),
  };
};

const getPointerValue = (angle, maxAngle, axis) => {
  const safeMaxAngle = Math.max(0.1, maxAngle);
  const denominator = safeMaxAngle * 2;
  if (axis === "x") {
    return clamp(0.5 - angle / denominator, 0, 1);
  }
  return clamp(0.5 + angle / denominator, 0, 1);
};

export const getTiltStateAtFrame = ({ frame, fps, config, totalDurationFrames }) => {
  const normalized = normalizeTiltAnimationConfig(config);
  const safeFrame = Math.max(0, Math.floor(getSafeNumber(frame, 0)));
  const safeFps = Math.max(1, getSafeNumber(fps, BASELINE_TILT_FPS));
  const safeTotalDurationFrames = Math.max(
    1,
    Math.floor(getSafeNumber(totalDurationFrames, 1))
  );
  const frameAtBaselineFps = (safeFrame * BASELINE_TILT_FPS) / safeFps;
  const totalDurationFramesAtBaselineFps =
    (safeTotalDurationFrames * BASELINE_TILT_FPS) / safeFps;
  const tiltDurationFramesAtBaselineFps = Math.max(
    1,
    totalDurationFramesAtBaselineFps * normalized.durationRatio
  );
  const progress = clamp(
    frameAtBaselineFps / tiltDurationFramesAtBaselineFps,
    0,
    1
  );
  const easedProgress = applyEasing(progress, normalized.easing);
  const angleX = lerp(normalized.startX, normalized.endX, easedProgress);
  const angleY = lerp(normalized.startY, normalized.endY, easedProgress);
  const pointerX = getPointerValue(angleX, normalized.max, "x");
  const pointerY = getPointerValue(angleY, normalized.max, "y");

  return {
    pointerX,
    pointerY,
  };
};

export const getUniversalTiltSettings = (config) => {
  const normalized = normalizeTiltAnimationConfig(config);
  return {
    base: "element",
    max: normalized.max * 2,
    perspective: normalized.perspective,
    reverse: false,
    speed: normalized.speed,
    easing: normalized.easing,
    reset: false,
    scale: 1,
  };
};
