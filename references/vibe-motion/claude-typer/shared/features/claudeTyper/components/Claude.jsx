import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useRef,
} from "react";
import PropTypes from "prop-types";
import UniversalTilt from "universal-tilt.js";
import ClawdMascot from "./ClawdMascot";
import {
  DEFAULT_CLAUDE_HEIGHT,
  DEFAULT_CLAUDE_WIDTH,
  PREVIEW_DEFAULT_HEIGHT_RATIO,
  PREVIEW_DEFAULT_WIDTH_RATIO,
} from "../config/claudeDimensions";
import {
  BASELINE_TILT_FPS,
  getTiltStateAtFrame,
  getUniversalTiltSettings,
  normalizeTiltAnimationConfig,
} from "../timing/tiltTimeline.js";
import { getCursorVisibleAtFrame } from "../timing/typingTimeline.js";

/**
 * Claude Component
 * ------------------
 * A customizable Claude-like UI component with typewriter text effects.
 * 
 * Features:
 * - Typewriter effect with configurable typing speed, delete speed, and pauses.
 * - Supports multiple "themes" (mac, hacker, light) with traffic-light style top bar.
 * - Responsive resizing: 
 *   - Draggable window (click + drag the top bar).
 *   - Resizable window (bottom-right corner handle).
 *   - Stays within viewport boundaries.
 * - Accepts both strings and { prompt, output } objects as input lines.
 * 
 * Props:
 * - lines: Array<string | { prompt: string, output: string }>
 *   The text lines to display in sequence.
 * - loop (bool): Whether to loop lines endlessly. Default: false.
 * - withDeleteEffect (bool): If true, text deletes before moving to next line. Default: true.
 * - typingSpeed (number): Delay (ms) between typing characters. Default: 50.
 * - deleteSpeed (number): Delay (ms) between deleting characters. Default: 25.
 * - pauseBeforeDelete (number): Delay (ms) before starting to delete. Default: 1000.
 * - pauseBeforeNextLine (number): Delay (ms) before moving to next line (if no delete). Default: 2000.
 * - claudeStyle ("mac" | "hacker" | "light"): Theme style. Default: "mac".
 * - model (string): Model name shown under "Claude Code". Default: "MiniMax-M2.7".
 * - fontSize (string): Tailwind font size class. Default: "text-sm".
 * - textLetterSpacing (string): CSS letter-spacing for Claude text. Default: "0.04em".
 * - className (string): Extra CSS classes.
 */

const themes = {
  mac: {
    container:
      "bg-white text-gray-900 rounded-xl max-w-full sm:max-w-2xl mx-auto border border-gray-200",
    topBar: "cursor-move bg-[#F5F5F5] px-4 pt-3 pb-3 sm:px-6",
    trafficLights: ["bg-red-500", "bg-yellow-500", "bg-green-500"],
    content: "bg-white px-4 pt-2 pb-4 sm:px-6 sm:pt-3 sm:pb-6 font-mono",
    prompt: "text-black",
    output: "text-black",
  },
  hacker: {
    container:
      "bg-black text-green-300 font-mono p-4 sm:p-6 rounded-xl border border-green-500",
    topBar: "cursor-move px-4 py-2 sm:px-6",
    trafficLights: ["bg-red-500", "bg-yellow-500", "bg-green-500"],
    content: "",
    prompt: "text-black",
    output: "text-green-300",
  },
  light: {
    container:
      "bg-white text-gray-900 font-mono p-4 sm:p-6 rounded-xl border border-gray-300",
    topBar: "cursor-move px-4 py-2 sm:px-6",
    trafficLights: ["bg-red-500", "bg-yellow-500", "bg-green-500"],
    content: "",
    prompt: "text-black",
    output: "text-gray-700",
  },
};

const monoCjkFontFamily =
  '"JetBrains Mono Variable", "JetBrains Mono", "SFMono-Regular", "Cascadia Mono", "Menlo", "Monaco", "Consolas", "Liberation Mono", "Courier New", "Noto Sans Mono CJK SC", "Noto Sans Mono CJK TC", "Sarasa Mono SC", monospace';

const INTERNAL_VISUAL_SCALE = 4;

const scaleValue = (value) => value * INTERNAL_VISUAL_SCALE;
const toPx = (value) => `${value}px`;
const HEIGHT_CHANGE_EPSILON = 0.2;
const HEIGHT_RENDER_SYNC_EPSILON = 0.05;

const TAILWIND_FONT_METRICS = {
  "text-xs": { fontSize: 12, lineHeight: 16 },
  "text-sm": { fontSize: 14, lineHeight: 20 },
  "text-base": { fontSize: 16, lineHeight: 24 },
  "text-lg": { fontSize: 18, lineHeight: 28 },
  "text-xl": { fontSize: 20, lineHeight: 28 },
  "text-2xl": { fontSize: 24, lineHeight: 32 },
  "text-3xl": { fontSize: 30, lineHeight: 36 },
  "text-4xl": { fontSize: 36, lineHeight: 40 },
};

const getScaledFontStyle = (
  fontSizeClass,
  textLineHeightMultiplier = 1
) => {
  const tokens =
    typeof fontSizeClass === "string" ? fontSizeClass.split(/\s+/) : [];
  const matchedToken = tokens.find((token) => TAILWIND_FONT_METRICS[token]);
  const { fontSize, lineHeight } =
    TAILWIND_FONT_METRICS[matchedToken || "text-sm"];
  const safeTextLineHeightMultiplier =
    typeof textLineHeightMultiplier === "number" &&
    Number.isFinite(textLineHeightMultiplier)
      ? Math.max(0.5, textLineHeightMultiplier)
      : 1;

  return {
    fontSize: toPx(scaleValue(fontSize)),
    lineHeight: toPx(scaleValue(lineHeight * safeTextLineHeightMultiplier)),
  };
};

const getViewport = () => {
  if (typeof window === "undefined") {
    return { width: 1200, height: 800 };
  }

  return { width: window.innerWidth, height: window.innerHeight };
};

const getResolvedViewport = ({ viewportWidth, viewportHeight } = {}) => {
  const fallback = getViewport();
  return {
    width:
      typeof viewportWidth === "number" &&
      Number.isFinite(viewportWidth) &&
      viewportWidth > 0
        ? viewportWidth
        : fallback.width,
    height:
      typeof viewportHeight === "number" &&
      Number.isFinite(viewportHeight) &&
      viewportHeight > 0
        ? viewportHeight
        : fallback.height,
  };
};

const getInitialSize = ({
  initialWidth,
  initialHeight,
  viewportWidth,
  viewportHeight,
} = {}) => {
  const viewport = getResolvedViewport({ viewportWidth, viewportHeight });
  const resolvedWidth =
    typeof initialWidth === "number" && Number.isFinite(initialWidth)
      ? Math.max(1, Math.min(initialWidth, viewport.width))
      : Math.min(viewport.width * PREVIEW_DEFAULT_WIDTH_RATIO, DEFAULT_CLAUDE_WIDTH);
  const resolvedHeight =
    typeof initialHeight === "number" && Number.isFinite(initialHeight)
      ? Math.max(1, Math.min(initialHeight, viewport.height))
      : Math.min(viewport.height * PREVIEW_DEFAULT_HEIGHT_RATIO, DEFAULT_CLAUDE_HEIGHT);

  return {
    width: resolvedWidth,
    height: resolvedHeight,
  };
};

const getInitialPosition = (
  size,
  { initialX, initialY, viewportWidth, viewportHeight } = {}
) => {
  const viewport = getResolvedViewport({
    viewportWidth,
    viewportHeight,
  });
  if (
    typeof initialX === "number" &&
    Number.isFinite(initialX) &&
    typeof initialY === "number" &&
    Number.isFinite(initialY)
  ) {
    return {
      x: Math.max(0, Math.min(initialX, viewport.width - size.width)),
      y: Math.max(0, Math.min(initialY, viewport.height - size.height)),
    };
  }

  return {
    x: Math.max(0, (viewport.width - size.width) / 2),
    y: Math.max(0, (viewport.height - size.height) / 2),
  };
};

const resolveLineText = (line) =>
  typeof line === "string" ? line : `${line.prompt ?? ""}${line.output ?? ""}`;

const WORD_JOINER = "\u2060";
const ASCII_TOKEN_CONNECTORS = new Set(["-", "/", "_", ".", ":", "\\"]);
const ASCII_ALPHA_NUMERIC_PATTERN = /^[A-Za-z0-9]$/;
const isAsciiAlphaNumeric = (value) => ASCII_ALPHA_NUMERIC_PATTERN.test(value);

const stabilizeInlineBreaks = (text) => {
  if (typeof text !== "string" || text.length === 0) {
    return "";
  }

  let stabilized = "";

  for (let index = 0; index < text.length; index += 1) {
    const current = text[index];
    const previous = text[index - 1] ?? "";
    const next = text[index + 1] ?? "";

    stabilized += current;

    // Keep ASCII path / slug / identifier fragments on the same line when
    // they still fit, so priming and typing share stable wrap points.
    if (
      ASCII_TOKEN_CONNECTORS.has(current) &&
      isAsciiAlphaNumeric(previous) &&
      isAsciiAlphaNumeric(next)
    ) {
      stabilized += WORD_JOINER;
    }
  }

  return stabilized;
};

const Claude = ({
  lines,
  loop = false,
  fixedPrompt = "",
  withDeleteEffect = true,
  typingSpeed = 50,
  deleteSpeed = 25,
  pauseBeforeDelete = 1000,
  pauseBeforeNextLine = 2000,
  pauseAfterNewline = 800,
  claudeStyle = "mac",
  fontSize = "text-lg",
  textLineHeightMultiplier = 1,
  textLetterSpacing = "0.04em",
  controlledText = null,
  showCursor = true,
  blinkCursor = true,
  interactive = true,
  onAutoLayoutReady = null,
  centerInViewport = false,
  centerViewportWidth = null,
  centerViewportHeight = null,
  centerViewportTopGap = null,
  layoutViewportWidth = null,
  layoutViewportHeight = null,
  initialWidth = null,
  initialHeight = null,
  initialX = null,
  initialY = null,
  renderFrame = null,
  renderFps = null,
  tiltTimelineDurationFrames = null,
  tiltAnimation = null,
  className = "",
}) => {
  // Typing state
  const [displayedText, setDisplayedText] = useState(""); // Current text shown
  const [lineIndex, setLineIndex] = useState(0);          // Current line index
  const [charIndex, setCharIndex] = useState(0);          // Current character index
  const [deleting, setDeleting] = useState(false);        // Deleting mode flag

  // Drag + resize state
  const initialSize = useRef(
    getInitialSize({
      initialWidth,
      initialHeight,
      viewportWidth: layoutViewportWidth,
      viewportHeight: layoutViewportHeight,
    })
  );
  const [size, setSize] = useState(initialSize.current);
  const [position, setPosition] = useState(() =>
    getInitialPosition(initialSize.current, {
      initialX,
      initialY,
      viewportWidth: layoutViewportWidth,
      viewportHeight: layoutViewportHeight,
    })
  ); // Window position

  const dragging = useRef(false);        // Drag state
  const resizing = useRef(false);        // Resize state
  const dragStartPos = useRef({ x: 0, y: 0 });  // Initial drag mouse pos
  const sizeStart = useRef({ width: 0, height: 0 }); // Initial size before resize
  const tiltSurfaceRef = useRef(null);
  const topBarRef = useRef(null);
  const contentRef = useRef(null);
  const contentMeasureRef = useRef(null);
  const minAutoHeight = useRef(initialSize.current.height);
  const baselineBottomGapRef = useRef(null);
  const currentHeightRef = useRef(initialSize.current.height);
  const lastMeasuredTargetHeightRef = useRef(initialSize.current.height);
  const lastMeasuredClampedHeightRef = useRef(initialSize.current.height);
  const hasReportedAutoLayoutReadyRef = useRef(false);
  const hasMountedLayoutSyncRef = useRef(false);
  const shouldAutoGrow =
    initialHeight === null || initialHeight === undefined;
  const normalizedTiltAnimation = useMemo(
    () => normalizeTiltAnimationConfig(tiltAnimation),
    [tiltAnimation]
  );
  const hasValidRenderFrame =
    typeof renderFrame === "number" && Number.isFinite(renderFrame);
  const hasValidRenderFps =
    typeof renderFps === "number" && Number.isFinite(renderFps) && renderFps > 0;
  const hasTiltAnimation = normalizedTiltAnimation.enabled && hasValidRenderFrame;

  useEffect(() => {
    if (!hasMountedLayoutSyncRef.current) {
      hasMountedLayoutSyncRef.current = true;
      return;
    }

    const nextSize = getInitialSize({
      initialWidth,
      initialHeight,
      viewportWidth: layoutViewportWidth,
      viewportHeight: layoutViewportHeight,
    });
    const nextPosition = getInitialPosition(nextSize, {
      initialX,
      initialY,
      viewportWidth: layoutViewportWidth,
      viewportHeight: layoutViewportHeight,
    });

    initialSize.current = nextSize;
    minAutoHeight.current = nextSize.height;
    currentHeightRef.current = nextSize.height;
    lastMeasuredTargetHeightRef.current = nextSize.height;
    lastMeasuredClampedHeightRef.current = nextSize.height;
    baselineBottomGapRef.current = null;
    hasReportedAutoLayoutReadyRef.current = false;

    setSize((prev) =>
      prev.width === nextSize.width && prev.height === nextSize.height
        ? prev
        : nextSize
    );
    setPosition((prev) =>
      prev.x === nextPosition.x && prev.y === nextPosition.y
        ? prev
        : nextPosition
    );
  }, [
    initialWidth,
    initialHeight,
    initialX,
    initialY,
    layoutViewportWidth,
    layoutViewportHeight,
  ]);

  // Resolve current line (supports strings or {prompt, output})
  const rawLine = lines[lineIndex % lines.length];
  const rawText = resolveLineText(rawLine);
  const fullText =
    fixedPrompt && rawText.startsWith(fixedPrompt)
      ? rawText.slice(fixedPrompt.length)
      : rawText;

  /**
   * Typing & deleting effect
   */
  useEffect(() => {
    if (controlledText !== null && controlledText !== undefined) {
      return;
    }

    let timeout;

    if (!deleting) {
      // Typing characters forward
      if (charIndex < fullText.length) {
        const currentChar = fullText[charIndex];
        const delay = currentChar === "\n" ? pauseAfterNewline : typingSpeed;
        timeout = setTimeout(() => {
          setDisplayedText((prev) => prev + currentChar);
          setCharIndex((prev) => prev + 1);
        }, delay);
      } else {
        // Finished typing → either delete or move to next line
        if (withDeleteEffect) {
          timeout = setTimeout(() => setDeleting(true), pauseBeforeDelete);
        } else if (loop) {
          timeout = setTimeout(() => {
            setLineIndex((prev) => {
              const next = (prev + 1) % lines.length;
              if (next === 0) {
                currentHeightRef.current = initialSize.current.height;
                setSize({ ...initialSize.current });
              }
              return next;
            });
            setDisplayedText("");
            setCharIndex(0);
          }, pauseBeforeNextLine);
        } else {
          // withDeleteEffect=false, loop=false: move to next line after pause
          const isLastLine = lineIndex >= lines.length - 1;
          const pause = isLastLine ? pauseBeforeNextLine : pauseBeforeNextLine;
          timeout = setTimeout(() => {
            setLineIndex((prev) => (prev + 1) % lines.length);
            setDisplayedText("");
            setCharIndex(0);
          }, pause);
        }
      }
    } else {
      // Deleting characters backwards
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText((prev) => prev.slice(0, -1));
        }, deleteSpeed);
      } else {
        // Finished deleting → move to next line
        setDeleting(false);
        setCharIndex(0);
        setLineIndex((prev) => {
          const next = (prev + 1) % lines.length;
          if (loop && next === 0) {
            currentHeightRef.current = initialSize.current.height;
            setSize({ ...initialSize.current });
          }
          return next;
        });
      }
    }

    return () => clearTimeout(timeout);
  }, [
    charIndex,
    deleting,
    displayedText,
    lines,
    fullText,
    typingSpeed,
    deleteSpeed,
    pauseBeforeDelete,
    pauseBeforeNextLine,
    pauseAfterNewline,
    withDeleteEffect,
    loop,
    lineIndex,
    controlledText,
  ]);

  useEffect(() => {
    if (controlledText === null || controlledText === undefined) {
      return;
    }

    setDisplayedText(controlledText);
  }, [controlledText]);

  useEffect(() => {
    currentHeightRef.current = size.height;
  }, [size.height]);

  useEffect(() => {
    if (!centerInViewport) {
      return;
    }

    const hasFixedWidth =
      typeof centerViewportWidth === "number" &&
      Number.isFinite(centerViewportWidth);
    const hasFixedHeight =
      typeof centerViewportHeight === "number" &&
      Number.isFinite(centerViewportHeight);
    const viewport = getResolvedViewport({
      viewportWidth: layoutViewportWidth,
      viewportHeight: layoutViewportHeight,
    });
    const resolvedViewportWidth = hasFixedWidth
      ? centerViewportWidth
      : viewport.width;
    const resolvedViewportHeight = hasFixedHeight
      ? centerViewportHeight
      : viewport.height;
    const hasTopGap =
      typeof centerViewportTopGap === "number" &&
      Number.isFinite(centerViewportTopGap);
    const resolvedTopGap = hasTopGap
      ? Math.max(0, centerViewportTopGap)
      : null;
    const centeredY = Math.max(0, (resolvedViewportHeight - size.height) / 2);
    const topAlignedY =
      resolvedTopGap === null
        ? centeredY
        : Math.max(
            0,
            Math.min(resolvedTopGap, Math.max(0, resolvedViewportHeight - size.height))
          );

    setPosition({
      x: Math.max(0, (resolvedViewportWidth - size.width) / 2),
      y: topAlignedY,
    });
  }, [
    centerInViewport,
    centerViewportWidth,
    centerViewportHeight,
    centerViewportTopGap,
    layoutViewportWidth,
    layoutViewportHeight,
    size.width,
    size.height,
  ]);

  /**
   * Drag & resize handlers
   */
  useEffect(() => {
    if (!interactive || typeof window === "undefined") {
      return;
    }

    const handleMouseMove = (e) => {
      // Handle dragging
      if (dragging.current) {
        setPosition(() => {
          const newX = e.clientX - dragStartPos.current.x;
          const newY = e.clientY - dragStartPos.current.y;
          return {
            x: Math.max(0, Math.min(newX, window.innerWidth - size.width)),
            y: Math.max(0, Math.min(newY, window.innerHeight - size.height)),
          };
        });
      }

      // Handle resizing
      if (resizing.current) {
        const newWidth = Math.max(
          300,
          Math.min(
            window.innerWidth - position.x,
            sizeStart.current.width + (e.clientX - dragStartPos.current.x)
          )
        );
        const newHeight = Math.max(
          200,
          Math.min(
            window.innerHeight - position.y,
            sizeStart.current.height + (e.clientY - dragStartPos.current.y)
          )
        );
        currentHeightRef.current = newHeight;
        setSize({ width: newWidth, height: newHeight });
      }
    };

    const handleMouseUp = () => {
      dragging.current = false;
      resizing.current = false;
      document.body.style.cursor = "auto";
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [
    position.x,
    position.y,
    size.width,
    size.height,
    interactive,
  ]);

  useLayoutEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const tiltSurface = tiltSurfaceRef.current;
    if (!tiltSurface) {
      return;
    }

    if (!hasTiltAnimation) {
      if (tiltSurface.universalTilt) {
        tiltSurface.universalTilt.destroy();
      }
      tiltSurface.style.transform = "";
      return;
    }

    if (tiltSurface.universalTilt) {
      tiltSurface.universalTilt.destroy();
    }

    UniversalTilt.init({
      elements: tiltSurface,
      settings: getUniversalTiltSettings(normalizedTiltAnimation),
    });

    const tiltInstance = tiltSurface.universalTilt;
    if (tiltInstance?.removeEventListeners) {
      try {
        tiltInstance.removeEventListeners();
      } catch {
        // ignore teardown differences across environments
      }
    }

    return () => {
      if (tiltSurface.universalTilt) {
        tiltSurface.universalTilt.destroy();
      }
    };
  }, [hasTiltAnimation, normalizedTiltAnimation]);

  useLayoutEffect(() => {
    if (typeof window === "undefined" || !hasTiltAnimation) {
      return;
    }

    const tiltSurface = tiltSurfaceRef.current;
    const tiltInstance = tiltSurface?.universalTilt;
    if (!tiltInstance) {
      return;
    }

    const resolvedFrame = hasValidRenderFrame
      ? Math.max(0, Math.floor(renderFrame))
      : 0;
    const resolvedFps = hasValidRenderFps ? renderFps : BASELINE_TILT_FPS;
    const tiltState = getTiltStateAtFrame({
      frame: resolvedFrame,
      fps: resolvedFps,
      config: normalizedTiltAnimation,
      totalDurationFrames: tiltTimelineDurationFrames,
    });

    if (!tiltInstance || !tiltInstance.updateElementPosition) {
      return;
    }

    try {
      tiltInstance.updateElementPosition();

      const clientX = tiltInstance.left + tiltInstance.width * tiltState.pointerX;
      const clientY = tiltInstance.top + tiltInstance.height * tiltState.pointerY;

      tiltInstance.event = {
        clientX,
        clientY,
        pageX: clientX + window.scrollX,
        pageY: clientY + window.scrollY,
      };

      tiltInstance.update();
    } catch {
      // Ignore tilt library errors (e.g., in React StrictMode)
    }
  }, [
    hasTiltAnimation,
    hasValidRenderFrame,
    hasValidRenderFps,
    normalizedTiltAnimation,
    position.x,
    position.y,
    renderFrame,
    renderFps,
    size.height,
    size.width,
    tiltTimelineDurationFrames,
  ]);

  const theme = themes[claudeStyle] || themes.mac;
  const isLightStyle = claudeStyle === "mac" || claudeStyle === "light";
  const renderedText =
    controlledText === null || controlledText === undefined
      ? displayedText
      : controlledText;
  const renderedDisplayText = useMemo(
    () => stabilizeInlineBreaks(renderedText),
    [renderedText]
  );
  const hasFrameCursorClock =
    typeof renderFrame === "number" &&
    Number.isFinite(renderFrame) &&
    typeof renderFps === "number" &&
    Number.isFinite(renderFps) &&
    renderFps > 0;
  const frameCursorVisible = hasFrameCursorClock
    ? getCursorVisibleAtFrame({ frame: renderFrame, fps: renderFps })
    : true;
  const resolvedCursorVisible = showCursor && (!blinkCursor || frameCursorVisible);
  const scaledFontStyle = getScaledFontStyle(
    fontSize,
    textLineHeightMultiplier
  );
  const hasLayoutViewportWidth =
    typeof layoutViewportWidth === "number" &&
    Number.isFinite(layoutViewportWidth) &&
    layoutViewportWidth > 0;
  const hasLayoutViewportHeight =
    typeof layoutViewportHeight === "number" &&
    Number.isFinite(layoutViewportHeight) &&
    layoutViewportHeight > 0;
  const shouldAutoRepositionForContent =
    shouldAutoGrow &&
    !interactive &&
    !centerInViewport &&
    typeof initialY === "number" &&
    Number.isFinite(initialY);

  useLayoutEffect(() => {
    if (!shouldAutoGrow || typeof window === "undefined") {
      return;
    }

    const runMeasurement = () => {
      const contentNode = contentRef.current;
      if (!contentNode) {
        return;
      }
      const visibleMeasureNode = contentMeasureRef.current;
      if (!visibleMeasureNode) {
        return;
      }
      const targetMeasureNode = visibleMeasureNode;

      const topBarHeight = topBarRef.current?.offsetHeight || 0;
      const computed = window.getComputedStyle(contentNode);
      const paddingTop = Number.parseFloat(computed.paddingTop) || 0;
      const paddingBottom = Number.parseFloat(computed.paddingBottom) || 0;
      const visibleNaturalHeight = Math.max(
        visibleMeasureNode.offsetHeight,
        visibleMeasureNode.scrollHeight
      );
      const visibleRequiredHeight =
        topBarHeight + paddingTop + paddingBottom + visibleNaturalHeight;
      const baselineMeasureNode = visibleMeasureNode;
      const baselineNaturalHeight = Math.max(
        baselineMeasureNode.offsetHeight,
        baselineMeasureNode.scrollHeight
      );
      const baselineRequiredHeight =
        topBarHeight + paddingTop + paddingBottom + baselineNaturalHeight;
      if (baselineBottomGapRef.current === null) {
        baselineBottomGapRef.current = Math.max(
          0,
          initialSize.current.height - baselineRequiredHeight
        );
      }
      const contentNaturalHeight = Math.max(
        targetMeasureNode.offsetHeight,
        targetMeasureNode.scrollHeight
      );
      const requiredHeight =
        topBarHeight + paddingTop + paddingBottom + contentNaturalHeight;
      const baseGap = baselineBottomGapRef.current ?? 0;
      const targetHeight = requiredHeight + baseGap;
      const visibleTargetHeight = visibleRequiredHeight + baseGap;
      const measuredTargetHeight = Math.max(targetHeight, visibleTargetHeight);
      const stabilizedTargetHeight = measuredTargetHeight;
      const hasFixedHeight =
        typeof centerViewportHeight === "number" &&
        Number.isFinite(centerViewportHeight);
      const viewportHeight = hasFixedHeight
        ? centerViewportHeight
        : hasLayoutViewportHeight
          ? layoutViewportHeight
          : window.innerHeight;
      const resolvedPositionY = shouldAutoRepositionForContent
        ? Math.max(
            0,
            Math.min(
              initialY,
              Math.max(
                0,
                viewportHeight - Math.min(stabilizedTargetHeight, viewportHeight)
              )
            )
          )
        : position.y;
      const maxHeight = Math.max(1, viewportHeight - resolvedPositionY);
      const clampedTarget = Math.max(
        minAutoHeight.current,
        Math.min(stabilizedTargetHeight, maxHeight)
      );
      lastMeasuredTargetHeightRef.current = stabilizedTargetHeight;
      lastMeasuredClampedHeightRef.current = clampedTarget;
      const signalAutoLayoutReady = () => {
        if (
          typeof onAutoLayoutReady !== "function" ||
          hasReportedAutoLayoutReadyRef.current
        ) {
          return;
        }

        hasReportedAutoLayoutReadyRef.current = true;
        if (
          typeof window === "undefined" ||
          typeof window.requestAnimationFrame !== "function"
        ) {
          onAutoLayoutReady();
          return;
        }

        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            onAutoLayoutReady();
          });
        });
      };

      if (
        shouldAutoRepositionForContent &&
        Math.abs(position.y - resolvedPositionY) > HEIGHT_RENDER_SYNC_EPSILON
      ) {
        setPosition((prev) =>
          Math.abs(prev.y - resolvedPositionY) <= HEIGHT_RENDER_SYNC_EPSILON
            ? prev
            : { ...prev, y: resolvedPositionY }
        );
      }

      if (clampedTarget <= currentHeightRef.current + HEIGHT_CHANGE_EPSILON) {
        return;
      }

      currentHeightRef.current = clampedTarget;
      setSize((prev) => ({ ...prev, height: clampedTarget }));
      signalAutoLayoutReady();
    };

    const frame = window.requestAnimationFrame(runMeasurement);

    return () => window.cancelAnimationFrame(frame);
  }, [
    renderedDisplayText,
    lines,
    fixedPrompt,
    textLetterSpacing,
    fontSize,
    claudeStyle,
    size.width,
    size.height,
    position.y,
    shouldAutoGrow,
    shouldAutoRepositionForContent,
    centerViewportHeight,
    layoutViewportHeight,
    hasLayoutViewportHeight,
    initialY,
    interactive,
    centerInViewport,
    renderFrame,
    onAutoLayoutReady,
  ]);
  const isMac = claudeStyle === "mac";
  const scaledBorderOffset = scaleValue(4);
  const scaledBarGap = scaleValue(8);
  const sizeLabel = `${Math.max(1, Math.round(size.width))}x${Math.max(
    1,
    Math.round(size.height)
  )}`;
  const cursorBg = isLightStyle ? "bg-black" : "bg-white";
  const sizeLabelColor = "rgba(17, 24, 39, 0.72)";
  const renderCursor = ({ visible = true } = {}) => (
    <span
      className={`inline-block ${cursorBg}`}
      style={{
        marginLeft: toPx(scaleValue(2)),
        height: "1em",
        width: toPx(scaleValue(8)),
        transform: `translateY(${toPx(scaleValue(2))})`,
        borderRadius: toPx(scaleValue(1)),
        opacity: visible ? 1 : 0,
      }}
      aria-hidden="true"
    />
  );
  const hasChromeTopBar = ["mac", "hacker", "light"].includes(claudeStyle);
  const topBarHeightFallback = scaleValue(isMac ? 29 : 25);
  const resolvedTopBarHeight = hasChromeTopBar
    ? topBarRef.current?.offsetHeight || topBarHeightFallback
    : 0;
  const fullPanelHeight = Math.max(0, size.height - resolvedTopBarHeight);
  const visiblePanelHeight = fullPanelHeight;
  const visibleWindowHeight = resolvedTopBarHeight + visiblePanelHeight;
  const brandForegroundOpacity = 1;
  const terminalForegroundOpacity = 1;

  return (
    <>
      <div
        ref={tiltSurfaceRef}
        className={`${theme.container} ${className}`}
        style={{
          position: "absolute",
          left: position.x,
          top: position.y,
          width: size.width,
          height: visibleWindowHeight,
          userSelect: "none",
          overflow: "hidden",
          maxWidth: hasLayoutViewportWidth ? layoutViewportWidth : "100vw",
          maxHeight: hasLayoutViewportHeight ? layoutViewportHeight : "100vh",
          transformStyle: "preserve-3d",
          willChange: hasTiltAnimation ? "transform" : undefined,
          borderRadius: toPx(16),
          ...(isMac
            ? null
            : {
                padding: toPx(scaleValue(16)),
                borderWidth: toPx(scaleValue(1)),
              }),
        }}
      >
        <div
          style={{
            width: size.width,
            height: visibleWindowHeight,
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
        {/* Top bar (draggable handle) */}
        {hasChromeTopBar && (
          <div
            ref={topBarRef}
            className={theme.topBar}
            style={{
              paddingLeft: toPx(scaleValue(16)),
              paddingRight: toPx(scaleValue(16)),
              paddingTop: toPx(scaleValue(isMac ? 9 : 7)),
              paddingBottom: toPx(scaleValue(isMac ? 9 : 7)),
            }}
            onMouseDown={
              interactive
                ? (e) => {
                    dragging.current = true;
                    dragStartPos.current = {
                      x: e.clientX - position.x,
                      y: e.clientY - position.y,
                    };
                    document.body.style.cursor = "move";
                  }
                : undefined
            }
          >
            <div className="flex items-center" style={{ gap: toPx(scaledBarGap) }}>
              {theme.trafficLights.map((color, i) => (
                <span
                  key={i}
                  className={`rounded-full ${color}`}
                  style={{
                    width: toPx(scaleValue(11)),
                    height: toPx(scaleValue(11)),
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Claude content area */}
        <div
          style={{
            overflow: "hidden",
            flex: "0 0 auto",
            height: visiblePanelHeight,
            position: "relative",
          }}
        >
          <div
            ref={contentRef}
            className={`${theme.content} ${fontSize}`}
            style={{
              height: fullPanelHeight,
              minHeight: 0,
              position: "relative",
              fontFamily: monoCjkFontFamily,
              ...scaledFontStyle,
              paddingLeft: toPx(scaleValue(16)),
              paddingRight: toPx(scaleValue(16)),
              paddingTop: toPx(scaleValue(8)),
              paddingBottom: toPx(scaleValue(16)),
            }}
          >
            <div
              ref={contentMeasureRef}
              style={{ opacity: 1 }}
            >
              <div
                className="flex items-center"
                style={{
                  marginBottom: toPx(scaleValue(8)),
                  marginLeft: toPx(scaledBorderOffset),
                  gap: toPx(scaleValue(8)),
                  opacity: brandForegroundOpacity,
                }}
              >
                <ClawdMascot height={toPx(scaleValue(25))} />
                <span
                  className="tracking-tight font-bold"
                  style={{
                    fontSize: toPx(scaleValue(14)),
                    lineHeight: toPx(scaleValue(20)),
                    fontFamily: monoCjkFontFamily,
                    color: "#DA7756",
                  }}
                >
                  Claude Code
                </span>
              </div>
              <div
                className="border-y"
                style={{
                  borderColor: "rgba(0, 0, 0, 1)",
                  borderTopWidth: toPx(scaleValue(1)),
                  borderBottomWidth: toPx(scaleValue(1)),
                  marginLeft: toPx(-scaledBorderOffset),
                  paddingTop: toPx(scaleValue(8)),
                  paddingBottom: toPx(scaleValue(8)),
                  width: `calc(100% + ${toPx(scaledBorderOffset)})`,
                  opacity: terminalForegroundOpacity,
                }}
              >
                <pre
                  className={`${theme.output} m-0 flex`}
                  style={{ letterSpacing: textLetterSpacing }}
                >
                  {fixedPrompt && (
                    <span
                      className={`${theme.prompt} inline-block shrink-0`}
                      style={{
                        marginLeft: toPx(-scaledBorderOffset),
                        transform: `translateY(${toPx(-scaleValue(1))})`,
                      }}
                    >
                      {fixedPrompt}
                    </span>
                  )}
                  <span className="block min-w-0 flex-1 whitespace-pre-wrap break-words">
                    {renderedDisplayText}
                    {renderCursor({ visible: resolvedCursorVisible })}
                  </span>
                </pre>
              </div>
            </div>
          </div>
        </div>

          {/* Resize handle (bottom-right corner) */}
          {interactive && (
            <div
              onMouseDown={(e) => {
                e.preventDefault();
                resizing.current = true;
                dragStartPos.current = { x: e.clientX, y: e.clientY };
                sizeStart.current = { width: size.width, height: size.height };
                document.body.style.cursor = "se-resize";
              }}
              style={{
                position: "absolute",
                bottom: toPx(scaleValue(2)),
                right: toPx(scaleValue(2)),
                width: toPx(scaleValue(12)),
                height: toPx(scaleValue(12)),
                cursor: "se-resize",
                borderRadius: toPx(scaleValue(2)),
              }}
            />
          )}
        </div>
      </div>
      {interactive && (
        <div
          style={{
            position: "absolute",
            left: toPx(position.x + size.width),
            top: toPx(position.y + visibleWindowHeight + scaleValue(4)),
            transform: "translateX(-100%)",
            fontFamily: monoCjkFontFamily,
            fontSize: toPx(scaleValue(6)),
            lineHeight: toPx(scaleValue(8)),
            letterSpacing: "0.04em",
            color: sizeLabelColor,
            pointerEvents: "none",
            userSelect: "none",
            zIndex: 40,
          }}
        >
          {sizeLabel}
        </div>
      )}
    </>
  );
};

Claude.propTypes = {
  lines: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({
        prompt: PropTypes.string.isRequired,
        output: PropTypes.string.isRequired,
      }),
    ])
  ).isRequired,
  loop: PropTypes.bool,
  fixedPrompt: PropTypes.string,
  withDeleteEffect: PropTypes.bool,
  typingSpeed: PropTypes.number,
  deleteSpeed: PropTypes.number,
  pauseBeforeDelete: PropTypes.number,
  pauseBeforeNextLine: PropTypes.number,
  pauseAfterNewline: PropTypes.number,
  claudeStyle: PropTypes.oneOf(["mac", "hacker", "light"]),
  model: PropTypes.string,
  fontSize: PropTypes.string,
  textLineHeightMultiplier: PropTypes.number,
  textLetterSpacing: PropTypes.string,
  controlledText: PropTypes.string,
  showCursor: PropTypes.bool,
  blinkCursor: PropTypes.bool,
  interactive: PropTypes.bool,
  onAutoLayoutReady: PropTypes.func,
  centerInViewport: PropTypes.bool,
  centerViewportWidth: PropTypes.number,
  centerViewportHeight: PropTypes.number,
  centerViewportTopGap: PropTypes.number,
  layoutViewportWidth: PropTypes.number,
  layoutViewportHeight: PropTypes.number,
  initialWidth: PropTypes.number,
  initialHeight: PropTypes.number,
  initialX: PropTypes.number,
  initialY: PropTypes.number,
  renderFrame: PropTypes.number,
  renderFps: PropTypes.number,
  tiltTimelineDurationFrames: PropTypes.number,
  tiltAnimation: PropTypes.shape({
    enabled: PropTypes.bool,
    max: PropTypes.number,
    perspective: PropTypes.number,
    speed: PropTypes.number,
    easing: PropTypes.string,
    startX: PropTypes.number,
    startY: PropTypes.number,
    endX: PropTypes.number,
    endY: PropTypes.number,
    durationRatio: PropTypes.number,
  }),
  className: PropTypes.string,
};

export default Claude;
