import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace expandPipelinePlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    configId: {
      displayName: 'ConfigId';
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
    dagLevels: {
      displayName: 'DagLevels';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    hasCycles: {
      displayName: 'HasCycles';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxParallelism: {
      displayName: 'MaxParallelism';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceConfigId: {
      displayName: 'SourceConfigId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalJobs: {
      displayName: 'TotalJobs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Compute the expanded execution plan from a PipelineConfig including parameter substitution, matrix expansion, filter evaluation, and DAG resolution.
   */
  export interface Params {
    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly configId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dagLevels?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasCycles?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxParallelism: ActionParam.PrimitiveType<'integer'>;

    readonly planId: ActionParam.PrimitiveType<'string'>;

    readonly sourceConfigId: ActionParam.PrimitiveType<'string'>;

    readonly totalJobs: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compute the expanded execution plan from a PipelineConfig including parameter substitution, matrix expansion, filter evaluation, and DAG resolution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: expandPipelinePlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<expandPipelinePlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compute the expanded execution plan from a PipelineConfig including parameter substitution, matrix expansion, filter evaluation, and DAG resolution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"string">} [configId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [dagLevels]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasCycles]
 * @param {ActionParam.PrimitiveType<"integer">} maxParallelism
 * @param {ActionParam.PrimitiveType<"string">} planId
 * @param {ActionParam.PrimitiveType<"string">} sourceConfigId
 * @param {ActionParam.PrimitiveType<"integer">} totalJobs
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface expandPipelinePlan extends ActionDefinition<expandPipelinePlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'expandPipelinePlan';
    description: 'Compute the expanded execution plan from a PipelineConfig including parameter substitution, matrix expansion, filter evaluation, and DAG resolution.';
    displayName: 'Expand Pipeline Plan';
    modifiedEntities: {
      ExpandedPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: expandPipelinePlan.ParamsDefinition;
    rid: 'ri.action.expand-pipeline-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'expand-pipeline-plan';

    signatures: expandPipelinePlan.Signatures;
  };
  apiName: 'expandPipelinePlan';
  type: 'action';
  unsanitizedApiName: 'expand-pipeline-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const expandPipelinePlan: expandPipelinePlan = {
  apiName: 'expandPipelinePlan',
  type: 'action',
  unsanitizedApiName: 'expand-pipeline-plan',
  osdkMetadata: $osdkMetadata,
};
