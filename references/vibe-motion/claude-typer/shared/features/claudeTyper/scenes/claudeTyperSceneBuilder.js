import { DEFAULT_TYPER_MODEL } from "../config/typerDefaults.js";
import {
  DEFAULT_PAUSE_AFTER_NEWLINE_MS,
  ENDING_HOLD_DURATION_MS,
  FIXED_PROMPT,
} from "../timing/typingTimeline.js";
import {
  getRemotionClaudeLayout,
  getSharedTyperDurationInFrames,
  getSharedTyperFrameState,
  getSharedTyperLines,
  resolveSharedTiltAnimation,
} from "../timing/typerPlayback.js";

export const resolveClaudeTyperSceneContext = ({
  prompt,
  model = DEFAULT_TYPER_MODEL,
  typingSpeedMs,
  prefilledLineCount,
  videoWidth,
  videoHeight,
  claudeWidth,
  tiltPreset,
  tiltDurationRatio,
  durationInFrames,
  lineCompleteFrames,
  fixedPrompt = FIXED_PROMPT,
} = {}) => {
  return {
    model,
    typingSpeedMs,
    prefilledLineCount,
    lines: getSharedTyperLines({ prompt, fixedPrompt }),
    durationInFrames,
    lineCompleteFrames,
    layout: getRemotionClaudeLayout({
      videoWidth,
      videoHeight,
      claudeWidth,
    }),
    tiltAnimation: resolveSharedTiltAnimation({
      overrides: {
        tiltPreset,
        tiltDurationRatio,
      },
    }),
  };
};

export const getClaudeTyperSceneDurationInFrames = ({
  fps,
  lines,
  typingSpeedMs,
  prefilledLineCount = 0,
  startOffsetFrames = 0,
  endingHoldDurationMs = ENDING_HOLD_DURATION_MS,
  pauseAfterNewlineMs = DEFAULT_PAUSE_AFTER_NEWLINE_MS,
  durationInFrames,
} = {}) => {
  return getSharedTyperDurationInFrames({
    fps,
    lines,
    typingSpeedMs,
    prefilledLineCount,
    startOffsetFrames,
    endingHoldDurationMs,
    pauseAfterNewlineMs,
    durationInFrames,
  });
};

export const buildClaudeTyperSceneProps = ({
  frame,
  fps,
  loop = false,
  sceneContext,
  startOffsetFrames = 0,
  endingHoldDurationMs = ENDING_HOLD_DURATION_MS,
  pauseAfterNewlineMs = DEFAULT_PAUSE_AFTER_NEWLINE_MS,
} = {}) => {
  const context = sceneContext ?? {};
  const lines = Array.isArray(context.lines) ? context.lines : [];
  const model =
    typeof context.model === "string" && context.model.length > 0
      ? context.model
      : DEFAULT_TYPER_MODEL;

  const frameState = getSharedTyperFrameState({
    frame,
    fps,
    lines,
    typingSpeedMs: context.typingSpeedMs,
    prefilledLineCount: context.prefilledLineCount,
    startOffsetFrames,
    endingHoldDurationMs,
    pauseAfterNewlineMs,
    lineCompleteFrames: context.lineCompleteFrames,
    loop,
  });

  return {
    lines,
    model,
    ...frameState,
    layout: context.layout,
    renderFrame: frame,
    renderFps: fps,
    tiltAnimation: context.tiltAnimation,
  };
};
