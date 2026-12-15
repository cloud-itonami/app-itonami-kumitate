import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace parseConfigYml {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    configId: {
      displayName: 'ConfigId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    configVersion: {
      displayName: 'ConfigVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    jobCount: {
      displayName: 'JobCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    refusalReasons: {
      displayName: 'RefusalReasons';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourcePath: {
      displayName: 'SourcePath';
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
    validationId: {
      displayName: 'ValidationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    validationStatus: {
      displayName: 'ValidationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workflowCount: {
      displayName: 'WorkflowCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Parse a CircleCI 2.1 config.yml file into a PipelineConfig object with structural metadata.
   */
  export interface Params {
    readonly configId: ActionParam.PrimitiveType<'string'>;

    readonly configVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly refusalReasons?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourcePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly validationStatus: ActionParam.PrimitiveType<'string'>;

    readonly workflowCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Parse a CircleCI 2.1 config.yml file into a PipelineConfig object with structural metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: parseConfigYml.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<parseConfigYml.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Parse a CircleCI 2.1 config.yml file into a PipelineConfig object with structural metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} configId
 * @param {ActionParam.PrimitiveType<"string">} configVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [jobCount]
 * @param {ActionParam.PrimitiveType<"string">} [refusalReasons]
 * @param {ActionParam.PrimitiveType<"string">} sourcePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [validationId]
 * @param {ActionParam.PrimitiveType<"string">} validationStatus
 * @param {ActionParam.PrimitiveType<"integer">} [workflowCount]
 */
export interface parseConfigYml extends ActionDefinition<parseConfigYml.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'parseConfigYml';
    description: 'Parse a CircleCI 2.1 config.yml file into a PipelineConfig object with structural metadata.';
    displayName: 'Parse Config YML';
    modifiedEntities: {
      PipelineConfig: {
        created: true;
        modified: false;
      };
    };
    parameters: parseConfigYml.ParamsDefinition;
    rid: 'ri.action.parse-config-yml';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'parse-config-yml';

    signatures: parseConfigYml.Signatures;
  };
  apiName: 'parseConfigYml';
  type: 'action';
  unsanitizedApiName: 'parse-config-yml';
  osdkMetadata: typeof $osdkMetadata;
}

export const parseConfigYml: parseConfigYml = {
  apiName: 'parseConfigYml',
  type: 'action',
  unsanitizedApiName: 'parse-config-yml',
  osdkMetadata: $osdkMetadata,
};
