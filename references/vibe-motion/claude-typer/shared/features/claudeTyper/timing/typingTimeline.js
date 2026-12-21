import { prompts } from "../data/prompts.js";

export const FIXED_PROMPT = "❯ ";
export const DEFAULT_TYPING_SPEED_MS = 104;
export const DEFAULT_DELETE_SPEED_MS = 30;
export const DEFAULT_PAUSE_AFTER_NEWLINE_MS = 0;
export const DEFAULT_PAUSE_AFTER_COMPLETE_FRAMES = 10;
export const ENDING_HOLD_DURATION_MS = 1200;
export const DEFAULT_TIMELINE_FPS = 30;
export const INITIAL_CURSOR_ONLY_FRAMES = 6;
export const INITIAL_CURSOR_ONLY_MS = Math.round(
  (INITIAL_CURSOR_ONLY_FRAMES / DEFAULT_TIMELINE_FPS) * 1000
);
export const CURSOR_CYCLE_FRAMES_AT_30FPS = 30;
export const CURSOR_ON_FRAMES_AT_30FPS = 22;

const getSafeFps = (fps) => {
  if (typeof fps !== "number" || !Number.isFinite(fps)) {
    return DEFAULT_TIMELINE_FPS;
  }
  return Math.max(1, fps);
};

export const getSafeTypingSpeedMs = (typingSpeedMs) => {
  if (typeof typingSpeedMs !== "number" || !Number.isFinite(typingSpeedMs)) {
    return DEFAULT_TYPING_SPEED_MS;
  }
  return Math.max(1, typingSpeedMs);
};

export const getSafeDeleteSpeedMs = (deleteSpeedMs) => {
  if (typeof deleteSpeedMs !== "number" || !Number.isFinite(deleteSpeedMs)) {
    return DEFAULT_DELETE_SPEED_MS;
  }
  return Math.max(1, deleteSpeedMs);
};

const normalizeMs = (value, fallback = 0) => {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return fallback;
  }
  return Math.max(0, value);
};

const normalizeFrames = (value, fallback = 0) => {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return fallback;
  }
  return Math.max(0, Math.round(value));
};

const normalizeDurationFrames = (value) => {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return null;
  }
  return Math.max(1, Math.round(value));
};

export const resolveLineText = (line) =>
  typeof line === "string" ? line : `${line?.prompt ?? ""}${line?.output ?? ""}`;

export const getNormalizedLines = (lines, fixedPrompt = FIXED_PROMPT) => {
  if (!Array.isArray(lines)) {
    return [];
  }

  return lines.map((line) => {
    const raw = resolveLineText(line);
    if (fixedPrompt && raw.startsWith(fixedPrompt)) {
      return raw.slice(fixedPrompt.length);
    }
    return raw;
  });
};

export const getLinesForRender = (prompt, fixedPrompt = FIXED_PROMPT) => {
  if (Array.isArray(prompt)) {
    const normalizedPrompt = prompt.filter((line) => typeof line === "string" && line.trim().length > 0);
    if (normalizedPrompt.length > 0) {
      return getNormalizedLines(normalizedPrompt, fixedPrompt);
    }
  } else if (typeof prompt === "string") {
    const normalizedPrompt = prompt.trim();
    if (normalizedPrompt.length > 0) {
      return getNormalizedLines([normalizedPrompt], fixedPrompt);
    }
  }
  return getNormalizedLines(prompts, fixedPrompt);
};

const getSafePrefilledLineCount = ({ lines, prefilledLineCount = 0 }) => {
  const normalizedLines = Array.isArray(lines) ? lines : [];
  if (
    typeof prefilledLineCount !== "number" ||
    !Number.isFinite(prefilledLineCount)
  ) {
    return 0;
  }

  return Math.max(
    0,
    Math.min(normalizedLines.length, Math.floor(prefilledLineCount))
  );
};

const getPrefilledText = ({ lines, prefilledLineCount = 0 }) => {
  const normalizedLines = Array.isArray(lines) ? lines : [];
  const safePrefilledLineCount = getSafePrefilledLineCount({
    lines: normalizedLines,
    prefilledLineCount,
  });
  if (safePrefilledLineCount === 0) {
    return "";
  }
  return normalizedLines[safePrefilledLineCount - 1] ?? "";
};

const getRemainingLinesAfterPrefill = ({ lines, prefilledLineCount = 0 }) => {
  const normalizedLines = Array.isArray(lines) ? lines : [];
  const safePrefilledLineCount = getSafePrefilledLineCount({
    lines: normalizedLines,
    prefilledLineCount,
  });
  return normalizedLines.slice(safePrefilledLineCount);
};

const getFrameDurationMs = ({ frames, fps }) =>
  (normalizeFrames(frames, DEFAULT_PAUSE_AFTER_COMPLETE_FRAMES) /
    getSafeFps(fps)) *
  1000;

const getCodepoints = (text) => Array.from(text ?? "");

const getFrameStep = ({ ms, fps }) =>
  Math.max(1, Math.round((normalizeMs(ms, 1) / 1000) * getSafeFps(fps)));

const getCommonPrefixLength = (firstText, secondText) => {
  const first = getCodepoints(firstText);
  const second = getCodepoints(secondText);
  const maxLength = Math.min(first.length, second.length);

  for (let i = 0; i < maxLength; i += 1) {
    if (first[i] !== second[i]) {
      return i;
    }
  }

  return maxLength;
};

const getLastChar = (text) => {
  const chars = getCodepoints(text);
  return chars[chars.length - 1] ?? null;
};

const getValidLineCompleteFrames = ({
  lineCompleteFrames,
  lines,
  prefilledLineCount = 0,
}) => {
  const remainingLines = getRemainingLinesAfterPrefill({
    lines,
    prefilledLineCount,
  });

  if (!Array.isArray(lineCompleteFrames) || remainingLines.length === 0) {
    return null;
  }

  const normalizedFrames = lineCompleteFrames
    .slice(0, remainingLines.length)
    .map((value) => normalizeDurationFrames(value));

  if (
    normalizedFrames.length !== remainingLines.length ||
    normalizedFrames.some((value) => value === null)
  ) {
    return null;
  }

  for (let i = 1; i < normalizedFrames.length; i += 1) {
    if (normalizedFrames[i] <= normalizedFrames[i - 1]) {
      return null;
    }
  }

  return normalizedFrames;
};

const getTransitionOperations = ({
  fromText,
  toText,
  typingStepFrames,
  deleteStepFrames,
}) => {
  const commonPrefixLength = getCommonPrefixLength(fromText, toText);
  const targetChars = getCodepoints(toText);
  let renderedChars = getCodepoints(fromText);
  const operations = [];

  while (renderedChars.length > commonPrefixLength) {
    renderedChars = renderedChars.slice(0, -1);
    operations.push({
      stepFrames: deleteStepFrames,
      text: renderedChars.join(""),
    });
  }

  for (
    let charIndex = commonPrefixLength;
    charIndex < targetChars.length;
    charIndex += 1
  ) {
    renderedChars.push(targetChars[charIndex]);
    operations.push({
      stepFrames: typingStepFrames,
      text: renderedChars.join(""),
    });
  }

  return operations;
};

export const getScheduledTypingActiveDurationMs = ({
  fps,
  lines,
  lineCompleteFrames,
  prefilledLineCount = 0,
}) => {
  const validLineCompleteFrames = getValidLineCompleteFrames({
    lineCompleteFrames,
    lines,
    prefilledLineCount,
  });

  if (!validLineCompleteFrames) {
    return null;
  }

  return (
    (validLineCompleteFrames[validLineCompleteFrames.length - 1] /
      getSafeFps(fps)) *
    1000
  );
};

export const getScheduledTextAtFrame = ({
  frame,
  fps,
  lines,
  lineCompleteFrames,
  typingSpeedMs,
  deleteSpeedMs = DEFAULT_DELETE_SPEED_MS,
  prefilledLineCount = 0,
}) => {
  const normalizedLines = Array.isArray(lines) ? lines : [];
  const validLineCompleteFrames = getValidLineCompleteFrames({
    lineCompleteFrames,
    lines: normalizedLines,
    prefilledLineCount,
  });

  if (!validLineCompleteFrames) {
    return null;
  }

  const safeFrame =
    typeof frame === "number" && Number.isFinite(frame)
      ? Math.max(0, Math.floor(frame))
      : 0;
  const remainingLines = getRemainingLinesAfterPrefill({
    lines: normalizedLines,
    prefilledLineCount,
  });
  const typingStepFrames = getFrameStep({
    ms: getSafeTypingSpeedMs(typingSpeedMs),
    fps,
  });
  const deleteStepFrames = getFrameStep({
    ms: getSafeDeleteSpeedMs(deleteSpeedMs),
    fps,
  });
  let renderedText = getPrefilledText({
    lines: normalizedLines,
    prefilledLineCount,
  });

  for (let lineIndex = 0; lineIndex < remainingLines.length; lineIndex += 1) {
    const targetText = remainingLines[lineIndex];
    const operations = getTransitionOperations({
      fromText: renderedText,
      toText: targetText,
      typingStepFrames,
      deleteStepFrames,
    });

    if (operations.length === 0) {
      if (safeFrame >= validLineCompleteFrames[lineIndex]) {
        renderedText = targetText;
        continue;
      }
      return renderedText;
    }

    const transitionDurationFrames = operations.reduce(
      (total, operation) => total + operation.stepFrames,
      0
    );
    let operationFrame =
      validLineCompleteFrames[lineIndex] - transitionDurationFrames;

    for (const operation of operations) {
      operationFrame += operation.stepFrames;
      if (safeFrame < operationFrame) {
        return renderedText;
      }
      renderedText = operation.text;
    }
  }

  return renderedText;
};

export const getTypingDurationMs = ({
  lines,
  typingSpeedMs,
  deleteSpeedMs = DEFAULT_DELETE_SPEED_MS,
  prefilledLineCount = 0,
  pauseAfterNewlineMs = DEFAULT_PAUSE_AFTER_NEWLINE_MS,
  pauseAfterCompleteMs = 0,
}) => {
  const safeTypingSpeed = getSafeTypingSpeedMs(typingSpeedMs);
  const safeDeleteSpeed = getSafeDeleteSpeedMs(deleteSpeedMs);
  const safePauseAfterNewline = normalizeMs(
    pauseAfterNewlineMs,
    DEFAULT_PAUSE_AFTER_NEWLINE_MS
  );
  const safePauseAfterComplete = normalizeMs(pauseAfterCompleteMs, 0);
  const normalizedLines = getRemainingLinesAfterPrefill({
    lines,
    prefilledLineCount,
  });
  let renderedText = getPrefilledText({
    lines,
    prefilledLineCount,
  });
  let totalDurationMs = 0;

  for (let i = 0; i < normalizedLines.length; i += 1) {
    const targetText = normalizedLines[i];
    const commonPrefixLength = getCommonPrefixLength(renderedText, targetText);
    const renderedChars = getCodepoints(renderedText);
    const targetChars = getCodepoints(targetText);
    const deleteCount = Math.max(0, renderedChars.length - commonPrefixLength);

    totalDurationMs += deleteCount * safeDeleteSpeed;
    renderedText = targetChars.slice(0, commonPrefixLength).join("");

    let previousChar = getLastChar(renderedText);
    for (
      let charIndex = commonPrefixLength;
      charIndex < targetChars.length;
      charIndex += 1
    ) {
      const currentChar = targetChars[charIndex];
      totalDurationMs +=
        previousChar === "\n" ? safePauseAfterNewline : safeTypingSpeed;
      renderedText += currentChar;
      previousChar = currentChar;
    }

    if (i < normalizedLines.length - 1) {
      totalDurationMs += safePauseAfterComplete;
    }
  }

  return totalDurationMs;
};

export const getTypingActiveDurationMs = ({
  lines,
  typingSpeedMs,
  startOffsetMs = INITIAL_CURSOR_ONLY_MS,
  prefilledLineCount = 0,
  pauseAfterNewlineMs = DEFAULT_PAUSE_AFTER_NEWLINE_MS,
  pauseAfterCompleteMs = 0,
  deleteSpeedMs = DEFAULT_DELETE_SPEED_MS,
}) => {
  return (
    normalizeMs(startOffsetMs, INITIAL_CURSOR_ONLY_MS) +
    getTypingDurationMs({
      lines,
      typingSpeedMs,
      deleteSpeedMs,
      prefilledLineCount,
      pauseAfterNewlineMs,
      pauseAfterCompleteMs,
    })
  );
};

export const getCycleDurationMs = ({
  lines,
  typingSpeedMs,
  startOffsetMs = INITIAL_CURSOR_ONLY_MS,
  endingHoldDurationMs = ENDING_HOLD_DURATION_MS,
  prefilledLineCount = 0,
  pauseAfterNewlineMs = DEFAULT_PAUSE_AFTER_NEWLINE_MS,
  pauseAfterCompleteMs = 0,
  deleteSpeedMs = DEFAULT_DELETE_SPEED_MS,
}) => {
  return (
    normalizeMs(startOffsetMs, INITIAL_CURSOR_ONLY_MS) +
    getTypingDurationMs({
      lines,
      typingSpeedMs,
      deleteSpeedMs,
      prefilledLineCount,
      pauseAfterNewlineMs,
      pauseAfterCompleteMs,
    }) +
    normalizeMs(endingHoldDurationMs, ENDING_HOLD_DURATION_MS)
  );
};

export const getDurationInFrames = ({
  fps,
  lines,
  typingSpeedMs,
  startOffsetMs = INITIAL_CURSOR_ONLY_MS,
  endingHoldDurationMs = ENDING_HOLD_DURATION_MS,
  prefilledLineCount = 0,
  pauseAfterNewlineMs = DEFAULT_PAUSE_AFTER_NEWLINE_MS,
  pauseAfterCompleteFrames = DEFAULT_PAUSE_AFTER_COMPLETE_FRAMES,
  deleteSpeedMs = DEFAULT_DELETE_SPEED_MS,
  durationInFrames,
}) => {
  const fixedDurationInFrames = normalizeDurationFrames(durationInFrames);
  if (fixedDurationInFrames) {
    return fixedDurationInFrames;
  }

  const safeFps = getSafeFps(fps);
  const durationMs = getCycleDurationMs({
    lines,
    typingSpeedMs,
    startOffsetMs,
    endingHoldDurationMs,
    prefilledLineCount,
    pauseAfterNewlineMs,
    pauseAfterCompleteMs: getFrameDurationMs({
      frames: pauseAfterCompleteFrames,
      fps: safeFps,
    }),
    deleteSpeedMs,
  });
  return Math.max(1, Math.ceil((durationMs / 1000) * safeFps));
};

const toTimelineMsFromFrame = ({ frame, fps }) => {
  const safeFrame =
    typeof frame === "number" && Number.isFinite(frame)
      ? Math.max(0, Math.floor(frame))
      : 0;
  return (safeFrame / getSafeFps(fps)) * 1000;
};

const resolveTimelineMs = ({ timelineMs, cycleDurationMs, loop }) => {
  const safeTimelineMs =
    typeof timelineMs === "number" && Number.isFinite(timelineMs)
      ? timelineMs
      : 0;

  if (!loop || cycleDurationMs <= 0) {
    return safeTimelineMs;
  }

  return ((safeTimelineMs % cycleDurationMs) + cycleDurationMs) % cycleDurationMs;
};

export const getTextAtTimelineMs = ({
  timelineMs,
  lines,
  typingSpeedMs,
  startOffsetMs = INITIAL_CURSOR_ONLY_MS,
  endingHoldDurationMs = ENDING_HOLD_DURATION_MS,
  prefilledLineCount = 0,
  pauseAfterNewlineMs = DEFAULT_PAUSE_AFTER_NEWLINE_MS,
  pauseAfterCompleteMs = 0,
  deleteSpeedMs = DEFAULT_DELETE_SPEED_MS,
  loop = false,
}) => {
  const normalizedLines = Array.isArray(lines) ? lines : [];
  if (normalizedLines.length === 0) {
    return "";
  }

  const prefilledText = getPrefilledText({
    lines: normalizedLines,
    prefilledLineCount,
  });
  const remainingLines = getRemainingLinesAfterPrefill({
    lines: normalizedLines,
    prefilledLineCount,
  });

  const safeTypingSpeed = getSafeTypingSpeedMs(typingSpeedMs);
  const safeDeleteSpeed = getSafeDeleteSpeedMs(deleteSpeedMs);
  const safeStartOffsetMs = normalizeMs(startOffsetMs, INITIAL_CURSOR_ONLY_MS);
  const safePauseAfterNewlineMs = normalizeMs(
    pauseAfterNewlineMs,
    DEFAULT_PAUSE_AFTER_NEWLINE_MS
  );
  const safePauseAfterCompleteMs = normalizeMs(pauseAfterCompleteMs, 0);
  const cycleDurationMs = getCycleDurationMs({
    lines: normalizedLines,
    typingSpeedMs: safeTypingSpeed,
    startOffsetMs: safeStartOffsetMs,
    endingHoldDurationMs,
    prefilledLineCount,
    pauseAfterNewlineMs: safePauseAfterNewlineMs,
    pauseAfterCompleteMs: safePauseAfterCompleteMs,
    deleteSpeedMs: safeDeleteSpeed,
  });

  let localTimelineMs = resolveTimelineMs({
    timelineMs,
    cycleDurationMs,
    loop,
  });

  if (remainingLines.length === 0) {
    return prefilledText;
  }

  if (localTimelineMs <= safeStartOffsetMs) {
    return prefilledText;
  }
  localTimelineMs -= safeStartOffsetMs;

  let renderedText = prefilledText;

  for (let i = 0; i < remainingLines.length; i += 1) {
    const targetText = remainingLines[i];
    const commonPrefixLength = getCommonPrefixLength(renderedText, targetText);
    const targetChars = getCodepoints(targetText);

    for (
      let deleteIndex = getCodepoints(renderedText).length;
      deleteIndex > commonPrefixLength;
      deleteIndex -= 1
    ) {
      if (localTimelineMs < safeDeleteSpeed) {
        return renderedText;
      }

      localTimelineMs -= safeDeleteSpeed;
      renderedText = getCodepoints(renderedText).slice(0, -1).join("");
    }

    let previousChar = getLastChar(renderedText);
    for (
      let charIndex = commonPrefixLength;
      charIndex < targetChars.length;
      charIndex += 1
    ) {
      const currentChar = targetChars[charIndex];
      const revealDelayMs =
        previousChar === "\n" ? safePauseAfterNewlineMs : safeTypingSpeed;

      if (localTimelineMs < revealDelayMs) {
        return renderedText;
      }

      localTimelineMs -= revealDelayMs;
      renderedText += currentChar;
      previousChar = currentChar;
    }

    if (i < remainingLines.length - 1) {
      if (localTimelineMs < safePauseAfterCompleteMs) {
        return renderedText;
      }

      localTimelineMs -= safePauseAfterCompleteMs;
    }
  }

  return renderedText;
};

export const getTextAtFrame = ({
  frame,
  fps,
  lines,
  typingSpeedMs,
  startOffsetMs = INITIAL_CURSOR_ONLY_MS,
  endingHoldDurationMs = ENDING_HOLD_DURATION_MS,
  prefilledLineCount = 0,
  pauseAfterNewlineMs = DEFAULT_PAUSE_AFTER_NEWLINE_MS,
  pauseAfterCompleteFrames = DEFAULT_PAUSE_AFTER_COMPLETE_FRAMES,
  deleteSpeedMs = DEFAULT_DELETE_SPEED_MS,
  lineCompleteFrames,
  loop = false,
}) => {
  const scheduledText = getScheduledTextAtFrame({
    frame,
    fps,
    lines,
    lineCompleteFrames,
    typingSpeedMs,
    deleteSpeedMs,
    prefilledLineCount,
  });

  if (scheduledText !== null) {
    return scheduledText;
  }

  const timelineMs = toTimelineMsFromFrame({ frame, fps });
  const safeFps = getSafeFps(fps);
  return getTextAtTimelineMs({
    timelineMs,
    lines,
    typingSpeedMs,
    startOffsetMs,
    endingHoldDurationMs,
    prefilledLineCount,
    pauseAfterNewlineMs,
    pauseAfterCompleteMs: getFrameDurationMs({
      frames: pauseAfterCompleteFrames,
      fps: safeFps,
    }),
    deleteSpeedMs,
    loop,
  });
};

export const getCursorVisibleAtFrame = ({
  frame,
  fps,
}) => {
  const safeFps = getSafeFps(fps);
  const safeFrame =
    typeof frame === "number" && Number.isFinite(frame)
      ? Math.max(0, Math.floor(frame))
      : 0;

  const cycleFrames = Math.max(
    1,
    Math.round((CURSOR_CYCLE_FRAMES_AT_30FPS / 30) * safeFps)
  );
  const onFrames = Math.max(
    1,
    Math.min(
      cycleFrames,
      Math.round((CURSOR_ON_FRAMES_AT_30FPS / 30) * safeFps)
    )
  );
  const cyclePosition = safeFrame % cycleFrames;
  return cyclePosition < onFrames;
};
