import { BasePlugin, type PluginTool } from "@phantasy/agent/plugins";

export class KnowledgeBasePlugin extends BasePlugin {
  name = "knowledge-base";
  version = "2.0.0";
  description = "Knowledge-base ingestion and retrieval plugin for Phantasy companions.";

  protected displayName = "Knowledge Base";
  protected category = "knowledge";
  protected tags = ["knowledge","documents","retrieval","memory"];
  protected permissions = ["internet"];
  protected workspace = "character" as const;
  protected extensionKind = "capability" as const;
  protected adminSurface =   {
    "tabId": "knowledge-base",
    "label": "Knowledge Base",
    "section": "character",
    "workspace": "character",
    "kind": "generic",
    "keywords": [
      "knowledge",
      "documents",
      "retrieval",
      "memory"
    ]
  } as const;
  protected configSchema =   {
    "type": "object",
    "properties": {
      "enabled": {
        "type": "boolean",
        "default": true
      }
    }
  };

  getTools(): PluginTool[] {
    return [];
  }
}

export default KnowledgeBasePlugin;
