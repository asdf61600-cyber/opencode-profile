import {
  DEFAULT_PAUSE_AFTER_NEWLINE_MS,
  DEFAULT_TIMELINE_FPS,
  DEFAULT_TYPING_SPEED_MS,
  ENDING_HOLD_DURATION_MS,
  FIXED_PROMPT,
  INITIAL_CURSOR_ONLY_FRAMES,
  getCursorVisibleAtFrame,
  getDurationInFrames,
  getLinesForRender,
  getSafeTypingSpeedMs,
  getScheduledTypingActiveDurationMs,
  getTextAtFrame,
  getTypingActiveDurationMs,
} from "./typingTimeline.js";
import {
  DEFAULT_TILT_ANIMATION,
  normalizeTiltAnimationConfig,
} from "./tiltTimeline.js";
import {
  getTiltAnimationByPreset,
  normalizeTiltPreset,
} from "./tiltPresets.js";
import {
  DEFAULT_CLAUDE_WIDTH,
  DEFAULT_VIDEO_HEIGHT,
  DEFAULT_VIDEO_WIDTH,
} from "../config/claudeDimensions.js";
import { CLAUDE_WINDOW_PANEL_EXPAND_DURATION_FRAMES } from "./windowIntroTimeline.js";

const isFiniteNumber = (value) =>
  typeof value === "number" && Number.isFinite(value);

const getStartOffsetMs = ({ fps, startOffsetFrames, startOffsetMs }) => {
  if (isFiniteNumber(startOffsetMs)) {
    return Math.max(0, startOffsetMs);
  }

  const safeFps = isFiniteNumber(fps)
    ? Math.max(1, fps)
    : DEFAULT_TIMELINE_FPS;
  const safeStartOffsetFrames = isFiniteNumber(startOffsetFrames)
    ? Math.max(0, Math.round(startOffsetFrames))
    : INITIAL_CURSOR_ONLY_FRAMES;

  return (safeStartOffsetFrames / safeFps) * 1000;
};

const mergeDefined = (base, patch) => ({
  ...base,
  ...Object.fromEntries(
    Object.entries(patch).filter(([, value]) => value !== undefined)
  ),
});

export const getSharedTyperLines = ({ prompt, fixedPrompt = FIXED_PROMPT } = {}) =>
  getLinesForRender(prompt, fixedPrompt);

export const getSharedTyperDurationInFrames = ({
  fps,
  lines,
  typingSpeedMs,
  startOffsetFrames = INITIAL_CURSOR_ONLY_FRAMES,
  startOffsetMs = undefined,
  endingHoldDurationMs = ENDING_HOLD_DURATION_MS,
  prefilledLineCount = 0,
  pauseAfterNewlineMs = DEFAULT_PAUSE_AFTER_NEWLINE_MS,
  durationInFrames,
}) =>
  getDurationInFrames({
    fps,
    lines,
    typingSpeedMs: getSafeTypingSpeedMs(typingSpeedMs),
    startOffsetMs: getStartOffsetMs({
      fps,
      startOffsetFrames,
      startOffsetMs,
    }),
    endingHoldDurationMs,
    prefilledLineCount,
    pauseAfterNewlineMs,
    durationInFrames,
  });

export const getSharedTyperFrameState = ({
  frame,
  fps,
  lines,
  typingSpeedMs = DEFAULT_TYPING_SPEED_MS,
  startOffsetFrames = INITIAL_CURSOR_ONLY_FRAMES,
  startOffsetMs = undefined,
  endingHoldDurationMs = ENDING_HOLD_DURATION_MS,
  prefilledLineCount = 0,
  pauseAfterNewlineMs = DEFAULT_PAUSE_AFTER_NEWLINE_MS,
  lineCompleteFrames,
  loop = false,
}) => {
  const safeTypingSpeedMs = getSafeTypingSpeedMs(typingSpeedMs);
  const resolvedStartOffsetMs = getStartOffsetMs({
    fps,
    startOffsetFrames,
    startOffsetMs,
  });
  const typingActiveDurationMs = getTypingActiveDurationMs({
    lines,
    typingSpeedMs: safeTypingSpeedMs,
    startOffsetMs: resolvedStartOffsetMs,
    prefilledLineCount,
    pauseAfterNewlineMs,
  });
  const scheduledTypingActiveDurationMs = getScheduledTypingActiveDurationMs({
    fps,
    lines,
    lineCompleteFrames,
    prefilledLineCount,
  });

  return {
    safeTypingSpeedMs,
    controlledText: getTextAtFrame({
      frame,
      fps,
      lines,
      typingSpeedMs: safeTypingSpeedMs,
      startOffsetMs: resolvedStartOffsetMs,
      endingHoldDurationMs,
      prefilledLineCount,
      pauseAfterNewlineMs,
      lineCompleteFrames,
      loop,
    }),
    showCursor: getCursorVisibleAtFrame({ frame, fps }),
    typingActiveDurationMs:
      scheduledTypingActiveDurationMs ?? typingActiveDurationMs,
    tiltTimelineDurationFrames: CLAUDE_WINDOW_PANEL_EXPAND_DURATION_FRAMES,
  };
};

export const resolveSharedTiltAnimation = ({
  base = DEFAULT_TILT_ANIMATION,
  overrides = {},
} = {}) => {
  const candidate = mergeDefined(base, overrides);
  const hasTiltPreset = overrides.tiltPreset !== undefined || base?.tiltPreset !== undefined;
  const presetAnimation = hasTiltPreset
    ? getTiltAnimationByPreset(normalizeTiltPreset(overrides.tiltPreset ?? base?.tiltPreset))
    : null;
  return normalizeTiltAnimationConfig({
    ...candidate,
    ...(presetAnimation ?? null),
    easing: "easeOutCubic",
    durationRatio: 1,
    ...(isFiniteNumber(overrides.tiltStartX) ? { startX: overrides.tiltStartX } : null),
    ...(isFiniteNumber(overrides.tiltStartY) ? { startY: overrides.tiltStartY } : null),
    ...(isFiniteNumber(overrides.tiltEndX) ? { endX: overrides.tiltEndX } : null),
    ...(isFiniteNumber(overrides.tiltEndY) ? { endY: overrides.tiltEndY } : null),
  });
};

export const getSafeDimension = (value, fallback) => {
  if (!isFiniteNumber(value)) {
    return fallback;
  }
  return Math.max(1, Math.round(value));
};

export const getRemotionClaudeLayout = ({
  videoWidth = DEFAULT_VIDEO_WIDTH,
  videoHeight = DEFAULT_VIDEO_HEIGHT,
  claudeWidth = DEFAULT_CLAUDE_WIDTH,
  claudeTopOffset = 100,
} = {}) => {
  const resolvedVideoWidth = getSafeDimension(videoWidth, DEFAULT_VIDEO_WIDTH);
  const resolvedVideoHeight = getSafeDimension(videoHeight, DEFAULT_VIDEO_HEIGHT);
  const safeClaudeWidth = isFiniteNumber(claudeWidth) ? claudeWidth : DEFAULT_CLAUDE_WIDTH;
  const resolvedClaudeWidth = Math.max(
    1,
    Math.min(resolvedVideoWidth, Math.round(safeClaudeWidth))
  );
  const resolvedClaudeX = Math.max(0, (resolvedVideoWidth - resolvedClaudeWidth) / 2);
  const resolvedClaudeY = Math.max(
    0,
    Math.min(claudeTopOffset, Math.max(0, resolvedVideoHeight - 1))
  );

  return {
    videoWidth: resolvedVideoWidth,
    videoHeight: resolvedVideoHeight,
    claudeWidth: resolvedClaudeWidth,
    claudeX: resolvedClaudeX,
    claudeY: resolvedClaudeY,
  };
};
