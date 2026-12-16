import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestRunRecords {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationSeconds: {
      displayName: 'DurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFlaky: {
      displayName: 'IsFlaky';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jobName: {
      displayName: 'JobName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pipelineId: {
      displayName: 'PipelineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workflowId: {
      displayName: 'WorkflowId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Import CircleCI API v2 run items (kumitate.runs.v1) and associated JUnit XML into the ontology for aggregation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationSeconds?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlaky?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jobName: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pipelineId: ActionParam.PrimitiveType<'string'>;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workflowId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Import CircleCI API v2 run items (kumitate.runs.v1) and associated JUnit XML into the ontology for aggregation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestRunRecords.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestRunRecords.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Import CircleCI API v2 run items (kumitate.runs.v1) and associated JUnit XML into the ontology for aggregation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [durationSeconds]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlaky]
 * @param {ActionParam.PrimitiveType<"string">} jobName
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pipelineId
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workflowId
 */
export interface ingestRunRecords extends ActionDefinition<ingestRunRecords.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestRunRecords';
    description: 'Import CircleCI API v2 run items (kumitate.runs.v1) and associated JUnit XML into the ontology for aggregation.';
    displayName: 'Ingest Run Records';
    modifiedEntities: {
      RunRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestRunRecords.ParamsDefinition;
    rid: 'ri.action.ingest-run-records';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-run-records';

    signatures: ingestRunRecords.Signatures;
  };
  apiName: 'ingestRunRecords';
  type: 'action';
  unsanitizedApiName: 'ingest-run-records';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestRunRecords: ingestRunRecords = {
  apiName: 'ingestRunRecords',
  type: 'action',
  unsanitizedApiName: 'ingest-run-records',
  osdkMetadata: $osdkMetadata,
};
