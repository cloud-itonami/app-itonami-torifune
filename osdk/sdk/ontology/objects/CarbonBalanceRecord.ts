import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AmaVehicle } from './AmaVehicle.js';
import type { SocialPost } from './SocialPost.js';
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

export namespace CarbonBalanceRecord {
  export type PropertyKeys =
    | 'balancePeriodEnd'
    | 'balancePeriodStart'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'netCarbonGrams'
    | 'offsetCredits'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly socialPosts: SocialPost.ObjectSet;
    readonly vehicle: $SingleLinkAccessor<AmaVehicle>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BalancePeriodEnd'
     */
    readonly balancePeriodEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BalancePeriodStart'
     */
    readonly balancePeriodStart: $PropType['timestamp'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NetCarbonGrams'
     */
    readonly netCarbonGrams: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OffsetCredits'
     */
    readonly offsetCredits: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CarbonBalanceRecord, CarbonBalanceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CarbonBalanceRecord.Props = keyof CarbonBalanceRecord.Props,
  > = $Osdk.Instance<CarbonBalanceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CarbonBalanceRecord.Props = keyof CarbonBalanceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CarbonBalanceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CarbonBalanceRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CarbonBalanceRecord.ObjectSet;
    props: CarbonBalanceRecord.Props;
    linksType: CarbonBalanceRecord.Links;
    strictProps: CarbonBalanceRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CarbonBalanceRecord';
    description: 'A computed carbon balance entry for a vehicle over a given period, used for emissions tracking and offset verification.';
    displayName: 'Carbon Balance Record';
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
      socialPosts: $ObjectMetadata.Link<SocialPost, true>;
      vehicle: $ObjectMetadata.Link<AmaVehicle, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BalancePeriodEnd'
       */
      balancePeriodEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BalancePeriodStart'
       */
      balancePeriodStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NetCarbonGrams'
       */
      netCarbonGrams: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OffsetCredits'
       */
      offsetCredits: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.CarbonBalanceRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CarbonBalanceRecord = {
  type: 'object',
  apiName: 'CarbonBalanceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CarbonBalanceRecord',
  },
} satisfies CarbonBalanceRecord & { internalDoNotUseMetadata: { rid: string } } as CarbonBalanceRecord;
