export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kumitate" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kumitate-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kumitatepipelineplanning" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKumitate" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kumitate Pipeline Planning Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models CircleCI-compatible pipeline configuration parsing, plan expansion, run aggregation, and validation artifacts for the kumitate dapp." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kumitate-pipeline-planning-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PipelineConfig": "configId",
  "ExpandedPlan": "planId",
  "RunRecord": "runId",
  "ValidationResult": "validationId",
  "McpSession": "sessionId",
  "WasmArtifact": "artifactId"
} as const;
export const ACTION_BINDINGS = {
  "parse-config-yml": {
    "objectType": "PipelineConfig",
    "primaryKey": "configId"
  },
  "expand-pipeline-plan": {
    "objectType": "ExpandedPlan",
    "primaryKey": "planId"
  },
  "validate-config": {
    "objectType": "ValidationResult",
    "primaryKey": "validationId"
  },
  "ingest-run-records": {
    "objectType": "RunRecord",
    "primaryKey": "runId"
  },
  "compile-wasm-artifact": {
    "objectType": "WasmArtifact",
    "primaryKey": "artifactId"
  },
  "open-mcp-session": {
    "objectType": "McpSession",
    "primaryKey": "sessionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
