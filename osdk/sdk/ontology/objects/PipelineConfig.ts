import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ExpandedPlan } from './ExpandedPlan.js';
import type { ValidationResult } from './ValidationResult.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PipelineConfig {
  export type PropertyKeys =
    | 'configId'
    | 'configVersion'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'jobCount'
    | 'refusalReasons'
    | 'sourcePath'
    | 'updatedAt'
    | 'validationDigest'
    | 'validationId'
    | 'validationStatus'
    | 'workflowCount';

  export interface Links {
    readonly expandedPlans: ExpandedPlan.ObjectSet;
    readonly referencedConfig: $SingleLinkAccessor<ValidationResult>;
    readonly validationResults: ValidationResult.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfigId'
     */
    readonly configId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConfigVersion'
     */
    readonly configVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobCount'
     */
    readonly jobCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefusalReasons'
     */
    readonly refusalReasons: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourcePath'
     */
    readonly sourcePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationId'
     */
    readonly validationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationStatus'
     */
    readonly validationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkflowCount'
     */
    readonly workflowCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PipelineConfig, PipelineConfig.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PipelineConfig.Props = keyof PipelineConfig.Props,
  > = $Osdk.Instance<PipelineConfig, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PipelineConfig.Props = keyof PipelineConfig.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PipelineConfig extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PipelineConfig';
  primaryKeyApiName: 'configId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PipelineConfig.ObjectSet;
    props: PipelineConfig.Props;
    linksType: PipelineConfig.Links;
    strictProps: PipelineConfig.StrictProps;
    requiredProps: 'configId';
    apiName: 'PipelineConfig';
    description: 'A parsed CircleCI 2.1 config.yml document with validation status and structural metadata.';
    displayName: 'Pipeline Configuration';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      expandedPlans: $ObjectMetadata.Link<ExpandedPlan, true>;
      referencedConfig: $ObjectMetadata.Link<ValidationResult, false>;
      validationResults: $ObjectMetadata.Link<ValidationResult, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'configId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfigId'
       */
      configId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfigVersion'
       */
      configVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobCount'
       */
      jobCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefusalReasons'
       */
      refusalReasons: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourcePath'
       */
      sourcePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationId'
       */
      validationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationStatus'
       */
      validationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkflowCount'
       */
      workflowCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.PipelineConfig';
    status: 'ACTIVE';
    titleProperty: 'configId';
    type: 'object';
    visibility: undefined;
  };
}

export const PipelineConfig = {
  type: 'object',
  apiName: 'PipelineConfig',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'configId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PipelineConfig',
  },
} satisfies PipelineConfig & { internalDoNotUseMetadata: { rid: string } } as PipelineConfig;
