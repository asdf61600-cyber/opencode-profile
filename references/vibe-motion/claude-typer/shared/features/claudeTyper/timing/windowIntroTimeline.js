export const CLAUDE_WINDOW_PANEL_EXPAND_DURATION_FRAMES = 30;
export const CLAUDE_WINDOW_BRAND_FADE_START_FRAME = 10;
export const CLAUDE_WINDOW_BRAND_FADE_DURATION_FRAMES = 8;
export const CLAUDE_WINDOW_TYPING_START_OFFSET_FRAMES =
  CLAUDE_WINDOW_PANEL_EXPAND_DURATION_FRAMES;

const clamp01 = (value) => Math.min(1, Math.max(0, value));

const easeOutCubic = (value) => {
  const clampedValue = clamp01(value);
  return 1 - Math.pow(1 - clampedValue, 3);
};

export const getClaudeWindowIntroStateAtFrame = ({ frame }) => {
  const safeFrame =
    typeof frame === "number" && Number.isFinite(frame)
      ? Math.max(0, Math.floor(frame))
      : 0;
  const expandLinearProgress = clamp01(
    safeFrame / CLAUDE_WINDOW_PANEL_EXPAND_DURATION_FRAMES
  );
  const panelRevealProgress = easeOutCubic(expandLinearProgress);
  const brandFadeProgress = clamp01(
    (safeFrame - CLAUDE_WINDOW_BRAND_FADE_START_FRAME) /
      CLAUDE_WINDOW_BRAND_FADE_DURATION_FRAMES
  );

  return {
    panelRevealProgress,
    brandFadeProgress,
    isPanelFullyExpanded: panelRevealProgress >= 1,
  };
};
