import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPipelineConfig = defineObject({
  apiName: "PipelineConfig",
  displayName: "Pipeline Configuration",
  pluralDisplayName: "Pipeline Configurations",
  description: "A parsed CircleCI v2.1 config.yml representation used for pipeline planning and expansion.",
  primaryKeyPropertyApiName: "configId",
  titlePropertyApiName: "configId",
  implementsInterfaces: interfaceMapping,
  properties: {
    configId: str(),
    sourceFilename: str(),
    configVersion: str(),
    jobCount: int(),
    workflowCount: int(),
    hasOrbs: bool(),
    parsedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExpandedPlan = defineObject({
  apiName: "ExpandedPlan",
  displayName: "Expanded Pipeline Plan",
  pluralDisplayName: "Expanded Pipeline Plans",
  description: "The computed pipeline plan after parameter substitution, matrix expansion, DAG resolution, and level assignment.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    sourceConfigId: str(),
    expandedJobCount: int(),
    maxParallelism: int(),
    dagDepth: int(),
    hasCycles: bool(),
    computedAt: ts(),
    configId: str(),
    artifactId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationResult = defineObject({
  apiName: "ValidationResult",
  displayName: "Validation Result",
  pluralDisplayName: "Validation Results",
  description: "Outcome of config validation including named rejection reasons for refused configurations.",
  primaryKeyPropertyApiName: "validationId",
  titlePropertyApiName: "validationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    validationId: str(),
    sourceConfigId: str(),
    isAccepted: bool(),
    rejectionCount: int(),
    validatedAt: ts(),
    configId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRunRecord = defineObject({
  apiName: "RunRecord",
  displayName: "Run Record",
  pluralDisplayName: "Run Records",
  description: "A single CircleCI API v2 run item (kumitate.runs.v1) used for failure, flaky, and slow aggregation.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    pipelineId: str(),
    workflowId: str(),
    jobName: str(),
    status: str(),
    durationSeconds: dbl(),
    isFlaky: bool(),
    planId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled Kotoba WASM module used for browser-side pipeline computation with zero external communication.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactPath: str(),
    sourceHash: str(),
    provenanceHash: str(),
    publicationHash: str(),
    isBrowserReady: bool(),
    compiledAt: ts(),
    sessionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpSession = defineObject({
  apiName: "McpSession",
  displayName: "MCP Session",
  pluralDisplayName: "MCP Sessions",
  description: "An active Model Context Protocol session for Kotoba stdio-based tool invocation.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    transportType: str(),
    isActive: bool(),
    toolCount: int(),
    openedAt: ts(),
    lastHeartbeat: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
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
      apiName: "sourceConfig",
      displayName: "sourceConfig",
      pluralDisplayName: "sourceConfig",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "configId",
});

export const linkConfigExpandsToPlan = defineLink({
  apiName: "configExpandsToPlan",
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

export const linkPlanContainsRunRecords = defineLink({
  apiName: "planContainsRunRecords",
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

export const linkWasmArtifactSupportsPlan = defineLink({
  apiName: "wasmArtifactSupportsPlan",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "supportedPlans",
      displayName: "supportedPlans",
      pluralDisplayName: "supportedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExpandedPlan,
    metadata: {
      apiName: "computingArtifact",
      displayName: "computingArtifact",
      pluralDisplayName: "computingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkMcpSessionExposesArtifact = defineLink({
  apiName: "mcpSessionExposesArtifact",
  one: {
    object: objMcpSession,
    metadata: {
      apiName: "exposedArtifacts",
      displayName: "exposedArtifacts",
      pluralDisplayName: "exposedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "servingSession",
      displayName: "servingSession",
      pluralDisplayName: "servingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kumitatePipelinePlanningToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kumitatePipelinePlanningGovernedRecords",
      displayName: "kumitatePipelinePlanningGovernedRecords",
      pluralDisplayName: "kumitatePipelinePlanningGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineConfig,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kumitatePipelinePlanningToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kumitatePipelinePlanningDomainItems",
      displayName: "kumitatePipelinePlanningDomainItems",
      pluralDisplayName: "kumitatePipelinePlanningDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineConfig,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionParseConfigYml = defineCreateObjectAction({
  objectType: objPipelineConfig,
  apiName: "parse-config-yml",
  displayName: "Parse Config YML",
  description: "Parse a CircleCI v2.1 config.yml file into a PipelineConfig object, extracting jobs, workflows, orbs, and parameters.",
  status: "active",
  parameterConfiguration: {
    configId: reqStr(),
    sourceFilename: reqStr(),
    configVersion: reqStr(),
    jobCount: reqInt(),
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
  displayName: "Validate Configuration",
  description: "Run validation against a PipelineConfig, producing named rejection reasons for refused configurations or confirming acceptance.",
  status: "active",
  parameterConfiguration: {
    validationId: reqStr(),
    sourceConfigId: reqStr(),
    isAccepted: reqBool(),
    rejectionCount: reqInt(),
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
  description: "Compute the full expanded plan from a validated PipelineConfig including parameter substitution, matrix expansion, DAG resolution, and level assignment.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    sourceConfigId: reqStr(),
    expandedJobCount: reqInt(),
    maxParallelism: reqInt(),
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
  description: "Import CircleCI API v2 run items (kumitate.runs.v1) and associated JUnit XML into the ontology for aggregation.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    pipelineId: reqStr(),
    workflowId: reqStr(),
    jobName: reqStr(),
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
  description: "Compile Kotoba source modules into a browser-ready WASM artifact using amu selfhost root compiler.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    artifactPath: reqStr(),
    sourceHash: reqStr(),
    provenanceHash: reqStr(),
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
  description: "Open a new Model Context Protocol session over stdio transport for Kotoba tool invocation.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    transportType: reqStr(),
    isActive: reqBool(),
    toolCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
