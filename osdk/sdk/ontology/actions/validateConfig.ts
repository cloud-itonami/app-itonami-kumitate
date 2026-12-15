import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateConfig {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    configId: {
      displayName: 'ConfigId';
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
    diagnosticCount: {
      displayName: 'DiagnosticCount';
      multiplicity: false;
      nullable: false;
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
    firstDiagnosticCode: {
      displayName: 'FirstDiagnosticCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAccepted: {
      displayName: 'IsAccepted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validatedAt: {
      displayName: 'ValidatedAt';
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
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Run Kotoba validation rules against a PipelineConfig and produce a ValidationResult with named diagnostics.
   */
  export interface Params {
    readonly configId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diagnosticCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstDiagnosticCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAccepted: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run Kotoba validation rules against a PipelineConfig and produce a ValidationResult with named diagnostics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateConfig.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateConfig.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run Kotoba validation rules against a PipelineConfig and produce a ValidationResult with named diagnostics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} configId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} diagnosticCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [firstDiagnosticCode]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAccepted
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} validationId
 */
export interface validateConfig extends ActionDefinition<validateConfig.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateConfig';
    description: 'Run Kotoba validation rules against a PipelineConfig and produce a ValidationResult with named diagnostics.';
    displayName: 'Validate Config';
    modifiedEntities: {
      ValidationResult: {
        created: true;
        modified: false;
      };
    };
    parameters: validateConfig.ParamsDefinition;
    rid: 'ri.action.validate-config';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-config';

    signatures: validateConfig.Signatures;
  };
  apiName: 'validateConfig';
  type: 'action';
  unsanitizedApiName: 'validate-config';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateConfig: validateConfig = {
  apiName: 'validateConfig',
  type: 'action',
  unsanitizedApiName: 'validate-config',
  osdkMetadata: $osdkMetadata,
};
