import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateGovernorCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkName: {
      displayName: 'CheckName';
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
    isHardViolation: {
      displayName: 'IsHardViolation';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    passRate: {
      displayName: 'PassRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    priorityOrder: {
      displayName: 'PriorityOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    provisionId: {
      displayName: 'ProvisionId';
      multiplicity: false;
      nullable: true;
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
   * Runs a single governor check against the current state of a market-entry entity and records the result.
   */
  export interface Params {
    readonly checkId: ActionParam.PrimitiveType<'string'>;

    readonly checkName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHardViolation: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly passRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly priorityOrder: ActionParam.PrimitiveType<'integer'>;

    readonly provisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a single governor check against the current state of a market-entry entity and records the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateGovernorCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateGovernorCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a single governor check against the current state of a market-entry entity and records the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkId
 * @param {ActionParam.PrimitiveType<"string">} checkName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isHardViolation
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"double">} [passRate]
 * @param {ActionParam.PrimitiveType<"integer">} priorityOrder
 * @param {ActionParam.PrimitiveType<"string">} [provisionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateGovernorCheck extends ActionDefinition<evaluateGovernorCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateGovernorCheck';
    description: 'Runs a single governor check against the current state of a market-entry entity and records the result.';
    displayName: 'Evaluate Governor Check';
    modifiedEntities: {
      GovernorCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateGovernorCheck.ParamsDefinition;
    rid: 'ri.action.evaluate-governor-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-governor-check';

    signatures: evaluateGovernorCheck.Signatures;
  };
  apiName: 'evaluateGovernorCheck';
  type: 'action';
  unsanitizedApiName: 'evaluate-governor-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateGovernorCheck: evaluateGovernorCheck = {
  apiName: 'evaluateGovernorCheck',
  type: 'action',
  unsanitizedApiName: 'evaluate-governor-check',
  osdkMetadata: $osdkMetadata,
};
