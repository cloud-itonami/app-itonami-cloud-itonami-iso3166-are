import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitEvidenceItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checklistItemId: {
      displayName: 'ChecklistItemId';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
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
    isRequired: {
      displayName: 'IsRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isSubmitted: {
      displayName: 'IsSubmitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    itemDescription: {
      displayName: 'ItemDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Marks an evidence checklist item as submitted and triggers verification workflow.
   */
  export interface Params {
    readonly checklistItemId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly isSubmitted: ActionParam.PrimitiveType<'boolean'>;

    readonly itemDescription: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an evidence checklist item as submitted and triggers verification workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitEvidenceItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitEvidenceItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an evidence checklist item as submitted and triggers verification workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checklistItemId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isRequired
 * @param {ActionParam.PrimitiveType<"boolean">} isSubmitted
 * @param {ActionParam.PrimitiveType<"string">} itemDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 */
export interface submitEvidenceItem extends ActionDefinition<submitEvidenceItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitEvidenceItem';
    description: 'Marks an evidence checklist item as submitted and triggers verification workflow.';
    displayName: 'Submit Evidence Item';
    modifiedEntities: {
      EvidenceChecklistItem: {
        created: true;
        modified: false;
      };
    };
    parameters: submitEvidenceItem.ParamsDefinition;
    rid: 'ri.action.submit-evidence-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-evidence-item';

    signatures: submitEvidenceItem.Signatures;
  };
  apiName: 'submitEvidenceItem';
  type: 'action';
  unsanitizedApiName: 'submit-evidence-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitEvidenceItem: submitEvidenceItem = {
  apiName: 'submitEvidenceItem',
  type: 'action',
  unsanitizedApiName: 'submit-evidence-item',
  osdkMetadata: $osdkMetadata,
};
