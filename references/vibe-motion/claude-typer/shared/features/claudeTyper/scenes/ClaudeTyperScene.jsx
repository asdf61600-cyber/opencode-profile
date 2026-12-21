import React from "react";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { useCurrentFrame } from "remotion";
import ClawdMascot from "../components/ClawdMascot";
import {
  DEFAULT_VIDEO_HEIGHT,
  DEFAULT_VIDEO_WIDTH,
} from "../config/claudeDimensions.js";

const CLAWD_HEIGHT_RATIO = 0.42;
const MIN_CLAWD_HEIGHT = 120;
const MAX_CLAWD_HEIGHT = 520;
const CLAWD_SCENE_SCALE = 1 / 3;
const CLAWD_BOTTOM_PADDING_RATIO = (178 - 172.77) / 178;
const PLATFORM_COLOR = "#111827";
const BASELINE_ANIMATION_FPS = 30;
const ANTICIPATION_DURATION_FRAMES = 6;
const ANTICIPATION_HOLD_FRAMES = 2;
const SQUAT_RELEASE_FRAMES = 2;
const TAKEOFF_SMEAR_DURATION_FRAMES = 4;
const ASCENT_DURATION_FRAMES = 10;
const HANGTIME_DURATION_FRAMES = 20;
const DESCENT_DURATION_FRAMES = 7;
const LANDING_SQUASH_DURATION_FRAMES = 3;
const LANDING_RECOVERY_DURATION_FRAMES = 5;
const ASCENT_END_X_RATIO = 0.62;
const HANGTIME_END_X_RATIO = 0.69;
const ANTICIPATION_SCALE_X = 1.12;
const ANTICIPATION_SCALE_Y = 0.77;
const LANDING_SCALE_X = 1.15;
const LANDING_SCALE_Y = 0.7;
const FAST_SEGMENT_SPEED_RATIO = 1.9;
const SLOW_MOTION_SPEED_RATIO = 0.55;
const TAKEOFF_SMEAR_MAX_OPACITY = 0.34;
const TAKEOFF_SMEAR_MAX_EXTRA_SCALE_Y = 1.6;
const TAKEOFF_SMEAR_MAX_SKEW_DEGREES = -11;
const VELOCITY_SAMPLE_OFFSET_FRAMES = 0.25;
const VELOCITY_STRETCH_MIN_SPEED = 8;
const VELOCITY_STRETCH_FULL_SPEED = 140;
const VELOCITY_STRETCH_MAX_ALONG_SCALE = 0.1;
const VELOCITY_STRETCH_MAX_ACROSS_SQUASH = 0.03;
const MOTION_BLUR_SHUTTER_ANGLE = 48;
const MOTION_BLUR_SAMPLES = 5;

const resolvePositiveNumber = (value, fallback) =>
  typeof value === "number" && Number.isFinite(value) && value > 0
    ? value
    : fallback;

const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
const clamp01 = (value) => clamp(value, 0, 1);
const lerp = (start, end, progress) => start + (end - start) * progress;

const easeOutQuart = (progress) => {
  const p = clamp01(progress);
  return 1 - Math.pow(1 - p, 4);
};

// Adds lift without changing velocity or acceleration at the segment joins.
const getArcBump = (progress) => {
  const p = clamp01(progress);
  return 64 * Math.pow(p, 3) * Math.pow(1 - p, 3);
};

const getDistance = (start, end) =>
  Math.hypot(end.x - start.x, end.y - start.y);

const getVelocityToward = (start, end, speed) => {
  const distance = Math.max(0.0001, getDistance(start, end));
  return {
    x: ((end.x - start.x) / distance) * speed,
    y: ((end.y - start.y) / distance) * speed,
  };
};

// Endpoint acceleration is zero, so adjacent segments can meet with C2 continuity.
const getQuinticHermiteValue = ({
  progress,
  duration,
  startValue,
  endValue,
  startVelocity,
  endVelocity,
}) => {
  const p = clamp01(progress);
  const startSlope = startVelocity * duration;
  const endSlope = endVelocity * duration;
  const remainingDistance = endValue - startValue - startSlope;
  const remainingSlope = endSlope - startSlope;
  const c3 = 10 * remainingDistance - 4 * remainingSlope;
  const c4 = -15 * remainingDistance + 7 * remainingSlope;
  const c5 = 6 * remainingDistance - 3 * remainingSlope;

  return (
    startValue +
    startSlope * p +
    c3 * Math.pow(p, 3) +
    c4 * Math.pow(p, 4) +
    c5 * Math.pow(p, 5)
  );
};

const getQuinticHermitePoint = ({
  frame,
  startFrame,
  duration,
  start,
  end,
  startVelocity,
  endVelocity,
}) => {
  const progress = (frame - startFrame) / duration;
  return {
    x: getQuinticHermiteValue({
      progress,
      duration,
      startValue: start.x,
      endValue: end.x,
      startVelocity: startVelocity.x,
      endVelocity: endVelocity.x,
    }),
    y: getQuinticHermiteValue({
      progress,
      duration,
      startValue: start.y,
      endValue: end.y,
      startVelocity: startVelocity.y,
      endVelocity: endVelocity.y,
    }),
  };
};

const getAnimationFrame = ({ frame, fps }) => {
  const safeFrame =
    typeof frame === "number" && Number.isFinite(frame) ? Math.max(0, frame) : 0;
  const safeFps = resolvePositiveNumber(fps, BASELINE_ANIMATION_FPS);
  return (safeFrame * BASELINE_ANIMATION_FPS) / safeFps;
};

// Motion stays frame-derived and fractional so later subframe blur sampling can reuse it.
const getClawdJumpState = ({
  frame,
  fps,
  startX,
  startY,
  endX,
  endY,
  highAirY,
  hangtimeLift,
}) => {
  const animationFrame = getAnimationFrame({ frame, fps });
  const jumpStartFrame =
    ANTICIPATION_DURATION_FRAMES + ANTICIPATION_HOLD_FRAMES;
  const ascentEndFrame = jumpStartFrame + ASCENT_DURATION_FRAMES;
  const hangtimeEndFrame = ascentEndFrame + HANGTIME_DURATION_FRAMES;
  const landingFrame = hangtimeEndFrame + DESCENT_DURATION_FRAMES;
  const landingSquashEndFrame =
    landingFrame + LANDING_SQUASH_DURATION_FRAMES;
  const landingRecoveryEndFrame =
    landingSquashEndFrame + LANDING_RECOVERY_DURATION_FRAMES;
  const takeoffSmearProgress = clamp01(
    (animationFrame - jumpStartFrame) / TAKEOFF_SMEAR_DURATION_FRAMES
  );
  const takeoffSmearIntensity =
    animationFrame > jumpStartFrame &&
    animationFrame < jumpStartFrame + TAKEOFF_SMEAR_DURATION_FRAMES
      ? Math.sin(takeoffSmearProgress * Math.PI)
      : 0;
  const start = { x: startX, y: startY };
  const ascentEnd = {
    x: lerp(startX, endX, ASCENT_END_X_RATIO),
    y: highAirY,
  };
  const hangtimeEnd = {
    x: lerp(startX, endX, HANGTIME_END_X_RATIO),
    y: highAirY,
  };
  const end = { x: endX, y: endY };
  const ascentDistance = getDistance(start, ascentEnd);
  const descentDistance = getDistance(hangtimeEnd, end);
  const slowMotionSpeed =
    ((hangtimeEnd.x - ascentEnd.x) / HANGTIME_DURATION_FRAMES) *
    SLOW_MOTION_SPEED_RATIO;
  const ascentFastVelocity = getVelocityToward(
    start,
    ascentEnd,
    (ascentDistance / ASCENT_DURATION_FRAMES) * FAST_SEGMENT_SPEED_RATIO
  );
  const ascentSlowVelocity = getVelocityToward(
    start,
    ascentEnd,
    slowMotionSpeed
  );
  const descentSlowVelocity = getVelocityToward(
    hangtimeEnd,
    end,
    slowMotionSpeed
  );
  const descentFastVelocity = getVelocityToward(
    hangtimeEnd,
    end,
    (descentDistance / DESCENT_DURATION_FRAMES) * FAST_SEGMENT_SPEED_RATIO
  );

  let centerX = startX;
  let surfaceY = startY;
  if (animationFrame >= landingFrame) {
    centerX = endX;
    surfaceY = endY;
  } else if (animationFrame >= hangtimeEndFrame) {
    const position = getQuinticHermitePoint({
      frame: animationFrame,
      startFrame: hangtimeEndFrame,
      duration: DESCENT_DURATION_FRAMES,
      start: hangtimeEnd,
      end,
      startVelocity: descentSlowVelocity,
      endVelocity: descentFastVelocity,
    });
    centerX = position.x;
    surfaceY = position.y;
  } else if (animationFrame >= ascentEndFrame) {
    const progress =
      (animationFrame - ascentEndFrame) / HANGTIME_DURATION_FRAMES;
    const position = getQuinticHermitePoint({
      frame: animationFrame,
      startFrame: ascentEndFrame,
      duration: HANGTIME_DURATION_FRAMES,
      start: ascentEnd,
      end: hangtimeEnd,
      startVelocity: ascentSlowVelocity,
      endVelocity: descentSlowVelocity,
    });
    centerX = position.x;
    surfaceY = position.y + getArcBump(progress) * hangtimeLift;
  } else if (animationFrame >= jumpStartFrame) {
    const position = getQuinticHermitePoint({
      frame: animationFrame,
      startFrame: jumpStartFrame,
      duration: ASCENT_DURATION_FRAMES,
      start,
      end: ascentEnd,
      startVelocity: ascentFastVelocity,
      endVelocity: ascentSlowVelocity,
    });
    centerX = position.x;
    surfaceY = position.y;
  }

  let scaleX = 1;
  let scaleY = 1;
  if (animationFrame < ANTICIPATION_DURATION_FRAMES) {
    const progress = easeOutQuart(
      animationFrame / ANTICIPATION_DURATION_FRAMES
    );
    scaleX = lerp(1, ANTICIPATION_SCALE_X, progress);
    scaleY = lerp(1, ANTICIPATION_SCALE_Y, progress);
  } else if (animationFrame < jumpStartFrame) {
    scaleX = ANTICIPATION_SCALE_X;
    scaleY = ANTICIPATION_SCALE_Y;
  } else if (animationFrame < jumpStartFrame + SQUAT_RELEASE_FRAMES) {
    const progress =
      1 -
      easeOutQuart(
        (animationFrame - jumpStartFrame) / SQUAT_RELEASE_FRAMES
      );
    scaleX = lerp(1, ANTICIPATION_SCALE_X, progress);
    scaleY = lerp(1, ANTICIPATION_SCALE_Y, progress);
  } else if (
    animationFrame >= landingFrame &&
    animationFrame < landingSquashEndFrame
  ) {
    const progress = easeOutQuart(
      (animationFrame - landingFrame) / LANDING_SQUASH_DURATION_FRAMES
    );
    scaleX = lerp(1, LANDING_SCALE_X, progress);
    scaleY = lerp(1, LANDING_SCALE_Y, progress);
  } else if (
    animationFrame >= landingSquashEndFrame &&
    animationFrame < landingRecoveryEndFrame
  ) {
    const progress =
      1 -
      easeOutQuart(
        (animationFrame - landingSquashEndFrame) /
          LANDING_RECOVERY_DURATION_FRAMES
      );
    scaleX = lerp(1, LANDING_SCALE_X, progress);
    scaleY = lerp(1, LANDING_SCALE_Y, progress);
  }

  return {
    centerX,
    surfaceY,
    scaleX,
    scaleY,
    takeoffSmearIntensity,
  };
};

const getVelocityStretch = ({ frame, fps, jumpStateProps }) => {
  const safeFps = resolvePositiveNumber(fps, BASELINE_ANIMATION_FPS);
  const sampleOffset =
    (VELOCITY_SAMPLE_OFFSET_FRAMES * safeFps) / BASELINE_ANIMATION_FPS;
  const before = getClawdJumpState({
    ...jumpStateProps,
    frame: frame - sampleOffset,
    fps: safeFps,
  });
  const after = getClawdJumpState({
    ...jumpStateProps,
    frame: frame + sampleOffset,
    fps: safeFps,
  });
  const sampleSpan = VELOCITY_SAMPLE_OFFSET_FRAMES * 2;
  const velocityX = (after.centerX - before.centerX) / sampleSpan;
  const velocityY = (after.surfaceY - before.surfaceY) / sampleSpan;
  const speed = Math.hypot(velocityX, velocityY);
  const intensity = clamp01(
    (speed - VELOCITY_STRETCH_MIN_SPEED) /
      (VELOCITY_STRETCH_FULL_SPEED - VELOCITY_STRETCH_MIN_SPEED)
  );

  return {
    angleDegrees: (Math.atan2(-velocityY, velocityX) * 180) / Math.PI,
    alongScale: 1 + VELOCITY_STRETCH_MAX_ALONG_SCALE * intensity,
    acrossScale: 1 - VELOCITY_STRETCH_MAX_ACROSS_SQUASH * intensity,
  };
};

const ClawdSmearLayer = ({
  frame,
  fps,
  clawdHeight,
  clawdBottomPadding,
  jumpStateProps,
}) => {
  const clawdMotion = getClawdJumpState({
    ...jumpStateProps,
    frame,
    fps,
  });
  const clawdBottom =
    clawdMotion.surfaceY - clawdBottomPadding * clawdMotion.scaleY;
  const smearOpacity =
    TAKEOFF_SMEAR_MAX_OPACITY * clawdMotion.takeoffSmearIntensity;
  const smearScaleX = lerp(1, 0.92, clawdMotion.takeoffSmearIntensity);
  const smearScaleY =
    clawdMotion.scaleY +
    TAKEOFF_SMEAR_MAX_EXTRA_SCALE_Y * clawdMotion.takeoffSmearIntensity;
  const smearSkewX =
    TAKEOFF_SMEAR_MAX_SKEW_DEGREES * clawdMotion.takeoffSmearIntensity;

  if (clawdMotion.takeoffSmearIntensity <= 0) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: clawdMotion.centerX,
        bottom: clawdBottom,
        width: "max-content",
        opacity: smearOpacity,
        transform: `translateX(-50%) skewX(${smearSkewX}deg) scale(${smearScaleX}, ${smearScaleY})`,
        transformOrigin: "center top",
        WebkitMaskImage:
          "linear-gradient(to bottom, #000 0%, #000 34%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, #000 0%, #000 34%, transparent 100%)",
      }}
    >
      <ClawdMascot title="" height={`${clawdHeight}px`} silhouette />
    </div>
  );
};

const ClawdBodyLayer = ({
  frame,
  fps,
  clawdHeight,
  clawdBottomPadding,
  jumpStateProps,
}) => {
  const clawdMotion = getClawdJumpState({
    ...jumpStateProps,
    frame,
    fps,
  });
  const velocityStretch = getVelocityStretch({
    frame,
    fps,
    jumpStateProps,
  });
  const clawdBottom =
    clawdMotion.surfaceY - clawdBottomPadding * clawdMotion.scaleY;

  return (
    <div
      style={{
        position: "absolute",
        left: clawdMotion.centerX,
        bottom: clawdBottom,
        width: "max-content",
        transform: `translateX(-50%) scale(${clawdMotion.scaleX}, ${clawdMotion.scaleY})`,
        transformOrigin: "center bottom",
      }}
    >
      <div
        style={{
          transform: `rotate(${velocityStretch.angleDegrees}deg) scale(${velocityStretch.alongScale}, ${velocityStretch.acrossScale}) rotate(${-velocityStretch.angleDegrees}deg)`,
          transformOrigin: "center bottom",
        }}
      >
        <ClawdMascot height={`${clawdHeight}px`} />
      </div>
    </div>
  );
};

const RemotionClawdBodyLayer = (props) => {
  const sampledFrame = useCurrentFrame();

  return <ClawdBodyLayer {...props} frame={sampledFrame} />;
};

const PreviewClawdBodyMotionBlur = ({ frame, ...props }) => {
  const shutterFraction = MOTION_BLUR_SHUTTER_ANGLE / 360;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        isolation: "isolate",
      }}
    >
      {Array.from({ length: MOTION_BLUR_SAMPLES }, (_, index) => {
        const sampleOffset =
          shutterFraction * ((index + 1) / MOTION_BLUR_SAMPLES);

        return (
          <div
            key={`preview-motion-blur-${index}`}
            style={{
              position: "absolute",
              inset: 0,
              mixBlendMode: "plus-lighter",
              filter: `opacity(${1 / MOTION_BLUR_SAMPLES})`,
            }}
          >
            <ClawdBodyLayer {...props} frame={frame - sampleOffset + 1} />
          </div>
        );
      })}
    </div>
  );
};

export const ClaudeTyperScene = ({
  layout,
  renderFrame = 0,
  renderFps = BASELINE_ANIMATION_FPS,
  enableRemotionMotionBlur = false,
  enablePreviewMotionBlur = false,
}) => {
  const canvasWidth = resolvePositiveNumber(
    layout?.videoWidth,
    DEFAULT_VIDEO_WIDTH
  );
  const canvasHeight = resolvePositiveNumber(
    layout?.videoHeight,
    DEFAULT_VIDEO_HEIGHT
  );
  const baseClawdHeight = Math.round(
    clamp(
      Math.min(canvasWidth, canvasHeight) * CLAWD_HEIGHT_RATIO,
      MIN_CLAWD_HEIGHT,
      MAX_CLAWD_HEIGHT
    )
  );
  const clawdHeight = Math.round(baseClawdHeight * CLAWD_SCENE_SCALE);
  const clawdBottomPadding = Math.round(
    clawdHeight * CLAWD_BOTTOM_PADDING_RATIO
  );
  const platformThickness = Math.max(
    3,
    Math.round(Math.min(canvasWidth, canvasHeight) * 0.004)
  );
  const lowerPlatform = {
    left: Math.round(canvasWidth * 0.08),
    bottom: Math.round(canvasHeight * 0.15),
    width: Math.round(canvasWidth * 0.3),
  };
  const upperPlatform = {
    right: Math.round(canvasWidth * 0.1),
    top: Math.round(canvasHeight * 0.24),
    width: Math.round(canvasWidth * 0.28),
  };
  const lowerSurfaceY = lowerPlatform.bottom + platformThickness;
  const upperSurfaceY = canvasHeight - upperPlatform.top;
  const visibleClawdHeight = clawdHeight - clawdBottomPadding;
  const upperHeadroom = Math.max(
    0,
    canvasHeight - upperSurfaceY - visibleClawdHeight
  );
  const highAirY =
    upperSurfaceY +
    Math.min(canvasHeight * 0.06, upperHeadroom * 0.55);
  const hangtimeLift = Math.min(canvasHeight * 0.006, upperHeadroom * 0.08);
  const jumpStateProps = {
    startX: lowerPlatform.left + lowerPlatform.width / 2,
    startY: lowerSurfaceY,
    endX: canvasWidth - upperPlatform.right - upperPlatform.width / 2,
    endY: upperSurfaceY,
    highAirY,
    hangtimeLift,
  };
  const clawdMotionLayerProps = {
    fps: renderFps,
    clawdHeight,
    clawdBottomPadding,
    jumpStateProps,
  };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <ClawdSmearLayer {...clawdMotionLayerProps} frame={renderFrame} />
      {enableRemotionMotionBlur ? (
        <CameraMotionBlur
          shutterAngle={MOTION_BLUR_SHUTTER_ANGLE}
          samples={MOTION_BLUR_SAMPLES}
        >
          <RemotionClawdBodyLayer {...clawdMotionLayerProps} />
        </CameraMotionBlur>
      ) : enablePreviewMotionBlur ? (
        <PreviewClawdBodyMotionBlur
          {...clawdMotionLayerProps}
          frame={renderFrame}
        />
      ) : (
        <ClawdBodyLayer {...clawdMotionLayerProps} frame={renderFrame} />
      )}
      <div
        style={{
          position: "absolute",
          left: lowerPlatform.left,
          bottom: lowerPlatform.bottom,
          width: lowerPlatform.width,
          height: platformThickness,
          backgroundColor: PLATFORM_COLOR,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: upperPlatform.right,
          top: upperPlatform.top,
          width: upperPlatform.width,
          height: platformThickness,
          backgroundColor: PLATFORM_COLOR,
        }}
      />
    </div>
  );
};
