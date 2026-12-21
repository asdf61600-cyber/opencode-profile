import { DEFAULT_TYPER_PROPS } from "./typerDefaults.js";
import { TILT_PRESET_OPTIONS } from "../timing/tiltPresets.js";

const toFiniteNumber = (value, fallback) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    return fallback;
  }
  return parsed;
};

const clamp = (value, min, max) =>
  Math.min(
    typeof max === "number" ? max : Number.POSITIVE_INFINITY,
    Math.max(typeof min === "number" ? min : Number.NEGATIVE_INFINITY, value)
  );

const normalizeInt = ({ rawValue, fallback, min = 1 }) =>
  Math.max(min, Math.round(toFiniteNumber(rawValue, fallback)));

const normalizeFloat = ({ rawValue, fallback, min, max }) =>
  clamp(toFiniteNumber(rawValue, fallback), min, max);

export const TYPER_PARAM_FIELDS = Object.freeze([
  {
    key: "prompt",
    label: "prompt",
    section: "primary",
    control: "textarea",
    normalize: ({ rawValue }) => String(rawValue ?? ""),
  },
  {
    key: "model",
    label: "model",
    section: "primary",
    control: "text",
    normalize: ({ rawValue }) => String(rawValue ?? ""),
  },
  {
    key: "typingSpeedMs",
    label: "typingSpeedMs",
    section: "grid",
    control: "number",
    min: 1,
    step: 1,
    normalize: ({ rawValue }) =>
      normalizeInt({
        rawValue,
        fallback: DEFAULT_TYPER_PROPS.typingSpeedMs,
        min: 1,
      }),
  },
  {
    key: "prefilledLineCount",
    label: "prefilledLineCount",
    section: "grid",
    control: "number",
    min: 0,
    step: 1,
    normalize: ({ rawValue }) =>
      normalizeInt({
        rawValue,
        fallback: DEFAULT_TYPER_PROPS.prefilledLineCount,
        min: 0,
      }),
  },
  {
    key: "videoWidth",
    label: "videoWidth",
    section: "grid",
    control: "number",
    min: 1,
    step: 1,
    normalize: ({ rawValue }) =>
      normalizeInt({
        rawValue,
        fallback: DEFAULT_TYPER_PROPS.videoWidth,
        min: 1,
      }),
  },
  {
    key: "videoHeight",
    label: "videoHeight",
    section: "grid",
    control: "number",
    min: 1,
    step: 1,
    normalize: ({ rawValue }) =>
      normalizeInt({
        rawValue,
        fallback: DEFAULT_TYPER_PROPS.videoHeight,
        min: 1,
      }),
  },
  {
    key: "claudeWidth",
    label: "claudeWidth",
    section: "grid",
    control: "number",
    min: 1,
    step: 1,
    normalize: ({ rawValue }) =>
      normalizeInt({
        rawValue,
        fallback: DEFAULT_TYPER_PROPS.claudeWidth,
        min: 1,
      }),
  },
  {
    key: "tiltPreset",
    label: "tiltPreset",
    section: "grid",
    control: "select",
    options: TILT_PRESET_OPTIONS,
    normalize: ({ rawValue }) => String(rawValue ?? ""),
  },
  {
    key: "tiltDurationRatio",
    label: "tiltDurationRatio",
    section: "grid",
    control: "number",
    min: 0,
    max: 1,
    step: 0.01,
    normalize: ({ rawValue }) =>
      normalizeFloat({
        rawValue,
        fallback: DEFAULT_TYPER_PROPS.tiltDurationRatio,
        min: 0,
        max: 1,
      }),
  },
]);

export const TYPER_PARAM_FIELD_BY_KEY = Object.freeze(
  Object.fromEntries(TYPER_PARAM_FIELDS.map((field) => [field.key, field]))
);

export const normalizeTyperParamValue = ({ key, rawValue, currentValue }) => {
  const field = TYPER_PARAM_FIELD_BY_KEY[key];
  if (!field) {
    return currentValue;
  }
  return field.normalize({ rawValue, currentValue });
};
