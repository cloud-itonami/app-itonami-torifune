import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runAscentSimulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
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
    energyConsumedKwh: {
      displayName: 'EnergyConsumedKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isSuccessful: {
      displayName: 'IsSuccessful';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    simulatedDistanceKm: {
      displayName: 'SimulatedDistanceKm';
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
   * Initiates and executes an ascent simulation for a vehicle, recording energy consumption and distance metrics.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly energyConsumedKwh: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuccessful?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly simulatedDistanceKm: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates and executes an ascent simulation for a vehicle, recording energy consumption and distance metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runAscentSimulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runAscentSimulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates and executes an ascent simulation for a vehicle, recording energy consumption and distance metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} energyConsumedKwh
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuccessful]
 * @param {ActionParam.PrimitiveType<"double">} simulatedDistanceKm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runAscentSimulation extends ActionDefinition<runAscentSimulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runAscentSimulation';
    description: 'Initiates and executes an ascent simulation for a vehicle, recording energy consumption and distance metrics.';
    displayName: 'Run Ascent Simulation';
    modifiedEntities: {
      AscentSimulation: {
        created: true;
        modified: false;
      };
    };
    parameters: runAscentSimulation.ParamsDefinition;
    rid: 'ri.action.run-ascent-simulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-ascent-simulation';

    signatures: runAscentSimulation.Signatures;
  };
  apiName: 'runAscentSimulation';
  type: 'action';
  unsanitizedApiName: 'run-ascent-simulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runAscentSimulation: runAscentSimulation = {
  apiName: 'runAscentSimulation',
  type: 'action',
  unsanitizedApiName: 'run-ascent-simulation',
  osdkMetadata: $osdkMetadata,
};
