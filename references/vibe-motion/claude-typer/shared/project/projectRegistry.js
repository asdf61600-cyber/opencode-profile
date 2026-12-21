import { claudeTyperPlugin } from "../features/claudeTyper/plugins/claudeTyperPlugin.js";
import { mapCompositionsById, mapPluginsById } from "../scaffold/projectBindingRuntime.js";

export const PROJECT_PLUGINS = Object.freeze([claudeTyperPlugin]);
export const PROJECT_PLUGINS_BY_ID = mapPluginsById(PROJECT_PLUGINS);

export const PROJECT_COMPOSITIONS = Object.freeze([
  {
    id: "Typer30fps",
    fps: 30,
    pluginId: claudeTyperPlugin.id,
  },
]);
export const PROJECT_COMPOSITIONS_BY_ID = mapCompositionsById(PROJECT_COMPOSITIONS);
