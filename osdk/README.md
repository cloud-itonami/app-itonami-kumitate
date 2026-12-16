<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kumitate — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kumitate-v1`
- **Display Name**: Kumitate Pipeline Planning Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kumitatePipelinePlanningToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kumitatePipelinePlanningToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PipelineConfig` (PK: `configId`) — A parsed CircleCI v2.1 config.yml representation used for pipeline planning and expansion.
- `ExpandedPlan` (PK: `planId`) — The computed pipeline plan after parameter substitution, matrix expansion, DAG resolution, and level assignment.
- `ValidationResult` (PK: `validationId`) — Outcome of config validation including named rejection reasons for refused configurations.
- `RunRecord` (PK: `runId`) — A single CircleCI API v2 run item (kumitate.runs.v1) used for failure, flaky, and slow aggregation.
- `WasmArtifact` (PK: `artifactId`) — A compiled Kotoba WASM module used for browser-side pipeline computation with zero external communication.
- `McpSession` (PK: `sessionId`) — An active Model Context Protocol session for Kotoba stdio-based tool invocation.
