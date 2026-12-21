import {
  DEFAULT_CLAUDE_WIDTH,
  DEFAULT_VIDEO_HEIGHT,
  DEFAULT_VIDEO_WIDTH,
} from "./claudeDimensions.js";
import { DEFAULT_PROMPT } from "../data/prompts.js";
import { DEFAULT_TILT_ANIMATION } from "../timing/tiltTimeline.js";
import { DEFAULT_TILT_PRESET } from "../timing/tiltPresets.js";

export const DEFAULT_TYPER_MODEL = "MiniMax-M2.7";
export const CONE_SYNC_DURATION_IN_FRAMES = 200;
export const CONE_SYNC_TYPING_SPEED_MS = 34;
export const CONE_SYNC_LINE_COMPLETE_FRAMES = Object.freeze([9, 36, 81, 110]);

export const DEFAULT_TYPER_PROPS = Object.freeze({
  prompt: DEFAULT_PROMPT,
  typingSpeedMs: CONE_SYNC_TYPING_SPEED_MS,
  prefilledLineCount: 0,
  durationInFrames: CONE_SYNC_DURATION_IN_FRAMES,
  lineCompleteFrames: CONE_SYNC_LINE_COMPLETE_FRAMES,
  model: DEFAULT_TYPER_MODEL,
  videoWidth: DEFAULT_VIDEO_WIDTH,
  videoHeight: DEFAULT_VIDEO_HEIGHT,
  claudeWidth: DEFAULT_CLAUDE_WIDTH,
  tiltPreset: DEFAULT_TILT_PRESET,
  tiltDurationRatio: DEFAULT_TILT_ANIMATION.durationRatio,
});
