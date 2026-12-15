import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileWasmArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    compiledAt: {
      displayName: 'CompiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sizeBytes: {
      displayName: 'SizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceModule: {
      displayName: 'SourceModule';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetTriple: {
      displayName: 'TargetTriple';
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
   * Compile a Kotoba module to WASM via amu selfhost and record provenance and publication metadata.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly compiledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly sourceModule: ActionParam.PrimitiveType<'string'>;

    readonly targetTriple: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compile a Kotoba module to WASM via amu selfhost and record provenance and publication metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileWasmArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileWasmArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compile a Kotoba module to WASM via amu selfhost and record provenance and publication metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"timestamp">} [compiledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"integer">} sizeBytes
 * @param {ActionParam.PrimitiveType<"string">} sourceModule
 * @param {ActionParam.PrimitiveType<"string">} targetTriple
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileWasmArtifact extends ActionDefinition<compileWasmArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileWasmArtifact';
    description: 'Compile a Kotoba module to WASM via amu selfhost and record provenance and publication metadata.';
    displayName: 'Compile WASM Artifact';
    modifiedEntities: {
      WasmArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: compileWasmArtifact.ParamsDefinition;
    rid: 'ri.action.compile-wasm-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-wasm-artifact';

    signatures: compileWasmArtifact.Signatures;
  };
  apiName: 'compileWasmArtifact';
  type: 'action';
  unsanitizedApiName: 'compile-wasm-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileWasmArtifact: compileWasmArtifact = {
  apiName: 'compileWasmArtifact',
  type: 'action',
  unsanitizedApiName: 'compile-wasm-artifact',
  osdkMetadata: $osdkMetadata,
};
