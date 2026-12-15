import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeCarbonBalance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    balancePeriodEnd: {
      displayName: 'BalancePeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    balancePeriodStart: {
      displayName: 'BalancePeriodStart';
      multiplicity: false;
      nullable: false;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    netCarbonGrams: {
      displayName: 'NetCarbonGrams';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    offsetCredits: {
      displayName: 'OffsetCredits';
      multiplicity: false;
      nullable: true;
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
   * Calculates the net carbon balance for a vehicle over a specified period and marks it as pending verification.
   */
  export interface Params {
    readonly balancePeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly balancePeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly netCarbonGrams: ActionParam.PrimitiveType<'double'>;

    readonly offsetCredits?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Calculates the net carbon balance for a vehicle over a specified period and marks it as pending verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeCarbonBalance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeCarbonBalance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Calculates the net carbon balance for a vehicle over a specified period and marks it as pending verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} balancePeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} balancePeriodStart
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"double">} netCarbonGrams
 * @param {ActionParam.PrimitiveType<"integer">} [offsetCredits]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeCarbonBalance extends ActionDefinition<computeCarbonBalance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeCarbonBalance';
    description: 'Calculates the net carbon balance for a vehicle over a specified period and marks it as pending verification.';
    displayName: 'Compute Carbon Balance';
    modifiedEntities: {
      CarbonBalanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: computeCarbonBalance.ParamsDefinition;
    rid: 'ri.action.compute-carbon-balance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-carbon-balance';

    signatures: computeCarbonBalance.Signatures;
  };
  apiName: 'computeCarbonBalance';
  type: 'action';
  unsanitizedApiName: 'compute-carbon-balance';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeCarbonBalance: computeCarbonBalance = {
  apiName: 'computeCarbonBalance',
  type: 'action',
  unsanitizedApiName: 'compute-carbon-balance',
  osdkMetadata: $osdkMetadata,
};
