import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveDisposalPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disposalMethod: {
      displayName: 'DisposalMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    plannedDisposalDate: {
      displayName: 'PlannedDisposalDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recoveryRatePercent: {
      displayName: 'RecoveryRatePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Approves a pending disposal plan, setting the approval flag and scheduling the disposal date.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disposalMethod: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly plannedDisposalDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly recoveryRatePercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a pending disposal plan, setting the approval flag and scheduling the disposal date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveDisposalPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveDisposalPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a pending disposal plan, setting the approval flag and scheduling the disposal date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disposalMethod
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedDisposalDate
 * @param {ActionParam.PrimitiveType<"double">} recoveryRatePercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveDisposalPlan extends ActionDefinition<approveDisposalPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveDisposalPlan';
    description: 'Approves a pending disposal plan, setting the approval flag and scheduling the disposal date.';
    displayName: 'Approve Disposal Plan';
    modifiedEntities: {
      DisposalPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: approveDisposalPlan.ParamsDefinition;
    rid: 'ri.action.approve-disposal-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-disposal-plan';

    signatures: approveDisposalPlan.Signatures;
  };
  apiName: 'approveDisposalPlan';
  type: 'action';
  unsanitizedApiName: 'approve-disposal-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveDisposalPlan: approveDisposalPlan = {
  apiName: 'approveDisposalPlan',
  type: 'action',
  unsanitizedApiName: 'approve-disposal-plan',
  osdkMetadata: $osdkMetadata,
};
