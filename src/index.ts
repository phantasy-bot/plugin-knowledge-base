import { BasePlugin, PluginManifest, PluginTool } from "@phantasy/core";

export class UknowledgeUbasePlugin extends BasePlugin {
  readonly name = "knowledge-base";
  readonly version = "1.0.0";

  getManifest(): PluginManifest {
    return {
      name: this.name,
      version: this.version,
      description: "knowledge-base plugin for Phantasy",
      author: "Phantasy",
      license: "BUSL-1.1",
      repository: "https://github.com/phantasy-bot/plugin-knowledge-base",
    };
  }

  getTools(): PluginTool[] {
    return [];
  }

  async initialize(): Promise<void> {
    console.log("[UknowledgeUbasePlugin] Initialized");
  }
}

export default UknowledgeUbasePlugin;
