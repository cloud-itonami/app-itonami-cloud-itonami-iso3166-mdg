import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementPhase } from './ProcurementPhase.js';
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

export namespace StatuteRecord {
  export type PropertyKeys =
    | 'articleNumber'
    | 'createdAt'
    | 'egressPermitted'
    | 'enactedAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEnforced'
    | 'legalInstrument'
    | 'phaseId'
    | 'statuteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly validatedPhases: $SingleLinkAccessor<ProcurementPhase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArticleNumber'
     */
    readonly articleNumber: $PropType['string'] | undefined;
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
     *   display name: 'EnactedAt'
     */
    readonly enactedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsEnforced'
     */
    readonly isEnforced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegalInstrument'
     */
    readonly legalInstrument: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteId'
     */
    readonly statuteId: $PropType['string'];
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<StatuteRecord, StatuteRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatuteRecord.Props = keyof StatuteRecord.Props,
  > = $Osdk.Instance<StatuteRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatuteRecord.Props = keyof StatuteRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatuteRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatuteRecord';
  primaryKeyApiName: 'statuteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatuteRecord.ObjectSet;
    props: StatuteRecord.Props;
    linksType: StatuteRecord.Links;
    strictProps: StatuteRecord.StrictProps;
    requiredProps: 'statuteId';
    apiName: 'StatuteRecord';
    description: 'A governed statute or regulatory reference from the statute/facts.cljk catalog, used to validate procurement-phase rules.';
    displayName: 'Statute Record';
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
      validatedPhases: $ObjectMetadata.Link<ProcurementPhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'statuteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArticleNumber'
       */
      articleNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EnactedAt'
       */
      enactedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsEnforced'
       */
      isEnforced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegalInstrument'
       */
      legalInstrument: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteId'
       */
      statuteId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    };
    rid: 'ri.StatuteRecord';
    status: 'ACTIVE';
    titleProperty: 'statuteId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatuteRecord = {
  type: 'object',
  apiName: 'StatuteRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'statuteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatuteRecord',
  },
} satisfies StatuteRecord & { internalDoNotUseMetadata: { rid: string } } as StatuteRecord;
