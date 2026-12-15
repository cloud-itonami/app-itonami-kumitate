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
    finishedAt: {
      displayName: 'FinishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isSlow: {
      displayName: 'IsSlow';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planId: {
      displayName: 'PlanId';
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
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Import run records from CircleCI API v2 items or kumitate.runs.v1 format and classify flaky or slow runs.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationSeconds?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlaky?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isSlow?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Import run records from CircleCI API v2 items or kumitate.runs.v1 format and classify flaky or slow runs.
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
 * Import run records from CircleCI API v2 items or kumitate.runs.v1 format and classify flaky or slow runs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [durationSeconds]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} finishedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlaky]
 * @param {ActionParam.PrimitiveType<"boolean">} [isSlow]
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestRunRecords extends ActionDefinition<ingestRunRecords.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestRunRecords';
    description: 'Import run records from CircleCI API v2 items or kumitate.runs.v1 format and classify flaky or slow runs.';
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
