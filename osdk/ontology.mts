import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kumitate under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPipelineConfig = defineObject({
  apiName: "PipelineConfig",
  displayName: "Pipeline Configuration",
  pluralDisplayName: "Pipeline Configurations",
  description: "A parsed CircleCI 2.1 config.yml document with validation status and structural metadata.",
  primaryKeyPropertyApiName: "configId",
  titlePropertyApiName: "configId",
  implementsInterfaces: interfaceMapping,
  properties: {
    configId: str(),
    sourcePath: str(),
    configVersion: str(),
    validationStatus: str(),
    refusalReasons: str(),
    jobCount: int(),
    workflowCount: int(),
    validationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExpandedPlan = defineObject({
  apiName: "ExpandedPlan",
  displayName: "Expanded Plan",
  pluralDisplayName: "Expanded Plans",
  description: "The computed execution plan after parameter substitution, matrix expansion, filter evaluation, and DAG resolution.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    sourceConfigId: str(),
    totalJobs: int(),
    maxParallelism: int(),
    dagLevels: int(),
    hasCycles: bool(),
    computedAt: ts(),
    configId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRunRecord = defineObject({
  apiName: "RunRecord",
  displayName: "Run Record",
  pluralDisplayName: "Run Records",
  description: "A single pipeline or workflow run imported from CircleCI API v2 items or kumitate.runs.v1 format.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    status: str(),
    startedAt: ts(),
    finishedAt: ts(),
    durationSeconds: dbl(),
    isFlaky: bool(),
    isSlow: bool(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationResult = defineObject({
  apiName: "ValidationResult",
  displayName: "Validation Result",
  pluralDisplayName: "Validation Results",
  description: "The outcome of Kotoba config validation including accepted or refused diagnostics.",
  primaryKeyPropertyApiName: "validationId",
  titlePropertyApiName: "validationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    validationId: str(),
    configId: str(),
    isAccepted: bool(),
    diagnosticCount: int(),
    firstDiagnosticCode: str(),
    validatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpSession = defineObject({
  apiName: "McpSession",
  displayName: "MCP Session",
  pluralDisplayName: "MCP Sessions",
  description: "A Model Context Protocol session state for the kumitate stdio transport.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    protocolVersion: str(),
    toolCount: int(),
    isActive: bool(),
    openedAt: ts(),
    closedAt: ts(),
    artifactId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled Kotoba WASM binary with provenance and publication metadata for browser or native execution.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    sourceModule: str(),
    targetTriple: str(),
    sizeBytes: int(),
    isPublished: bool(),
    compiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkConfigHasPlan = defineLink({
  apiName: "configHasPlan",
  one: {
    object: objPipelineConfig,
    metadata: {
      apiName: "expandedPlans",
      displayName: "expandedPlans",
      pluralDisplayName: "expandedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExpandedPlan,
    metadata: {
      apiName: "sourceConfig",
      displayName: "sourceConfig",
      pluralDisplayName: "sourceConfig",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "configId",
});

export const linkConfigHasValidation = defineLink({
  apiName: "configHasValidation",
  one: {
    object: objPipelineConfig,
    metadata: {
      apiName: "validationResults",
      displayName: "validationResults",
      pluralDisplayName: "validationResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationResult,
    metadata: {
      apiName: "validatedConfig",
      displayName: "validatedConfig",
      pluralDisplayName: "validatedConfig",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "configId",
});

export const linkPlanContainsRuns = defineLink({
  apiName: "planContainsRuns",
  one: {
    object: objExpandedPlan,
    metadata: {
      apiName: "runRecords",
      displayName: "runRecords",
      pluralDisplayName: "runRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRunRecord,
    metadata: {
      apiName: "sourcePlan",
      displayName: "sourcePlan",
      pluralDisplayName: "sourcePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkWasmArtifactServesSession = defineLink({
  apiName: "wasmArtifactServesSession",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpSession,
    metadata: {
      apiName: "servingArtifact",
      displayName: "servingArtifact",
      pluralDisplayName: "servingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkValidationRefersToConfig = defineLink({
  apiName: "validationRefersToConfig",
  one: {
    object: objValidationResult,
    metadata: {
      apiName: "referringValidations",
      displayName: "referringValidations",
      pluralDisplayName: "referringValidations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineConfig,
    metadata: {
      apiName: "referencedConfig",
      displayName: "referencedConfig",
      pluralDisplayName: "referencedConfig",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "validationId",
});

export const actionParseConfigYml = defineCreateObjectAction({
  objectType: objPipelineConfig,
  apiName: "parse-config-yml",
  displayName: "Parse Config YML",
  description: "Parse a CircleCI 2.1 config.yml file into a PipelineConfig object with structural metadata.",
  status: "active",
  parameterConfiguration: {
    configId: reqStr(),
    sourcePath: reqStr(),
    configVersion: reqStr(),
    validationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExpandPipelinePlan = defineCreateObjectAction({
  objectType: objExpandedPlan,
  apiName: "expand-pipeline-plan",
  displayName: "Expand Pipeline Plan",
  description: "Compute the expanded execution plan from a PipelineConfig including parameter substitution, matrix expansion, filter evaluation, and DAG resolution.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    sourceConfigId: reqStr(),
    totalJobs: reqInt(),
    maxParallelism: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateConfig = defineCreateObjectAction({
  objectType: objValidationResult,
  apiName: "validate-config",
  displayName: "Validate Config",
  description: "Run Kotoba validation rules against a PipelineConfig and produce a ValidationResult with named diagnostics.",
  status: "active",
  parameterConfiguration: {
    validationId: reqStr(),
    configId: reqStr(),
    isAccepted: reqBool(),
    diagnosticCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestRunRecords = defineCreateObjectAction({
  objectType: objRunRecord,
  apiName: "ingest-run-records",
  displayName: "Ingest Run Records",
  description: "Import run records from CircleCI API v2 items or kumitate.runs.v1 format and classify flaky or slow runs.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    finishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileWasmArtifact = defineCreateObjectAction({
  objectType: objWasmArtifact,
  apiName: "compile-wasm-artifact",
  displayName: "Compile WASM Artifact",
  description: "Compile a Kotoba module to WASM via amu selfhost and record provenance and publication metadata.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    sourceModule: reqStr(),
    targetTriple: reqStr(),
    sizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenMcpSession = defineCreateObjectAction({
  objectType: objMcpSession,
  apiName: "open-mcp-session",
  displayName: "Open MCP Session",
  description: "Initialize a Model Context Protocol session over stdio transport and record tool advertisement.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    protocolVersion: reqStr(),
    toolCount: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
