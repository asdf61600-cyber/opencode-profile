import { DEFAULT_TYPER_PROPS } from "../config/typerDefaults.js";
import {
  normalizeTyperParamValue,
  TYPER_PARAM_FIELDS,
} from "../config/typerParamSchema.js";
import { ClaudeTyperScene } from "../scenes/ClaudeTyperScene.jsx";
import {
  buildClaudeTyperSceneProps,
  getClaudeTyperSceneDurationInFrames,
  resolveClaudeTyperSceneContext,
} from "../scenes/claudeTyperSceneBuilder.js";

export const buildClaudeTyperSceneContextFromParams = (pluginParams = {}) =>
  resolveClaudeTyperSceneContext({
    prompt: pluginParams.prompt,
    model: pluginParams.model,
    typingSpeedMs: pluginParams.typingSpeedMs,
    prefilledLineCount: pluginParams.prefilledLineCount,
    videoWidth: pluginParams.videoWidth,
    videoHeight: pluginParams.videoHeight,
    claudeWidth: pluginParams.claudeWidth,
    tiltPreset: pluginParams.tiltPreset,
    tiltDurationRatio: pluginParams.tiltDurationRatio,
    durationInFrames: pluginParams.durationInFrames,
    lineCompleteFrames: pluginParams.lineCompleteFrames,
  });

export const claudeTyperPlugin = Object.freeze({
  id: "claude-typer",
  controlPanelTitle: "Remotion Parameters",
  paramFields: TYPER_PARAM_FIELDS,
  defaultProps: DEFAULT_TYPER_PROPS,
  SceneComponent: ClaudeTyperScene,
  waitForSceneLayoutReady: false,
  normalizeParamValue: ({ key, rawValue, currentValue }) =>
    normalizeTyperParamValue({ key, rawValue, currentValue }),
  resolveSceneContext: (pluginParams) => {
    const resolvedPluginParams = {
      ...DEFAULT_TYPER_PROPS,
      ...(pluginParams ?? {}),
    };
    return buildClaudeTyperSceneContextFromParams(resolvedPluginParams);
  },
  getDurationInFrames: ({ fps, sceneContext, pluginParams } = {}) => {
    const resolvedSceneContext =
      sceneContext ?? claudeTyperPlugin.resolveSceneContext(pluginParams);
    return getClaudeTyperSceneDurationInFrames({
      fps,
      lines: resolvedSceneContext.lines,
      typingSpeedMs: resolvedSceneContext.typingSpeedMs,
      prefilledLineCount: resolvedSceneContext.prefilledLineCount,
      durationInFrames: resolvedSceneContext.durationInFrames,
    });
  },
  buildSceneProps: ({ frame, fps, loop, sceneContext, pluginParams } = {}) => {
    const resolvedSceneContext =
      sceneContext ?? claudeTyperPlugin.resolveSceneContext(pluginParams);
    return buildClaudeTyperSceneProps({
      frame,
      fps,
      loop,
      sceneContext: resolvedSceneContext,
    });
  },
  getLayout: ({ sceneContext, pluginParams } = {}) => {
    const resolvedSceneContext =
      sceneContext ?? claudeTyperPlugin.resolveSceneContext(pluginParams);
    return resolvedSceneContext.layout;
  },
});
