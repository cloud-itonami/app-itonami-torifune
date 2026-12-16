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
    altitudeCeilingM: {
      displayName: 'AltitudeCeilingM';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completed: {
      displayName: 'Completed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    simulatedEmissionsKg: {
      displayName: 'SimulatedEmissionsKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    simulationTimestamp: {
      displayName: 'SimulationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Initiates and executes an ascent simulation for a vehicle, modeling emissions under test conditions.
   */
  export interface Params {
    readonly altitudeCeilingM: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly completed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly simulatedEmissionsKg: ActionParam.PrimitiveType<'double'>;

    readonly simulationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates and executes an ascent simulation for a vehicle, modeling emissions under test conditions.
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
 * Initiates and executes an ascent simulation for a vehicle, modeling emissions under test conditions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} altitudeCeilingM
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [completed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} simulatedEmissionsKg
 * @param {ActionParam.PrimitiveType<"timestamp">} simulationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runAscentSimulation extends ActionDefinition<runAscentSimulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runAscentSimulation';
    description: 'Initiates and executes an ascent simulation for a vehicle, modeling emissions under test conditions.';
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
