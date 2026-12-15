import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-are under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMarketEntryEntity = defineObject({
  apiName: "MarketEntryEntity",
  displayName: "Market-Entry Entity",
  pluralDisplayName: "Market-Entry Entitys",
  description: "A business entity seeking market-entry authorization in the UAE, tracked through the intake-to-decision lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    tradeLicenseNumber: str(),
    isAuthorizedRepresentative: bool(),
    intakeTimestamp: ts(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A single legal provision from UAE statute catalogs that governs market-entry requirements.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    statuteCode: str(),
    provisionText: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    isHardViolation: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single entry in the UAE regional-culture catalog covering national dishes, protected products, crafts, festivals, or heritage sites.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    iso3Code: str(),
    category: str(),
    summary: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheck = defineObject({
  apiName: "GovernorCheck",
  displayName: "Governor Check",
  pluralDisplayName: "Governor Checks",
  description: "One of the seven ordered governor checks in the market-entry compliance decision cycle.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    priorityOrder: int(),
    isHardViolation: bool(),
    lastEvaluatedAt: ts(),
    passRate: dbl(),
    provisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record in the immutable audit ledger capturing a state transition or decision event.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    entityId: str(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceChecklistItem = defineObject({
  apiName: "EvidenceChecklistItem",
  displayName: "Evidence Checklist Item",
  pluralDisplayName: "Evidence Checklist Items",
  description: "A single required evidence document or verification artifact in the market-entry evidence checklist.",
  primaryKeyPropertyApiName: "checklistItemId",
  titlePropertyApiName: "checklistItemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checklistItemId: str(),
    itemDescription: str(),
    isRequired: bool(),
    isSubmitted: bool(),
    submittedAt: ts(),
    verificationStatus: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityStatuteProvision = defineLink({
  apiName: "entityStatuteProvision",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "statuteProvisions",
      displayName: "statuteProvisions",
      pluralDisplayName: "statuteProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "referencingEntities",
      displayName: "referencingEntities",
      pluralDisplayName: "referencingEntities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityAuditLedgerEntry = defineLink({
  apiName: "entityAuditLedgerEntry",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "referencingEntity",
      displayName: "referencingEntity",
      pluralDisplayName: "referencingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorCheckAuditLedgerEntry = defineLink({
  apiName: "governorCheckAuditLedgerEntry",
  one: {
    object: objGovernorCheck,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "referencingGovernorCheck",
      displayName: "referencingGovernorCheck",
      pluralDisplayName: "referencingGovernorCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkEntityEvidenceChecklistItem = defineLink({
  apiName: "entityEvidenceChecklistItem",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "evidenceChecklistItems",
      displayName: "evidenceChecklistItems",
      pluralDisplayName: "evidenceChecklistItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceChecklistItem,
    metadata: {
      apiName: "referencingEntity",
      displayName: "referencingEntity",
      pluralDisplayName: "referencingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteProvisionGovernorCheck = defineLink({
  apiName: "statuteProvisionGovernorCheck",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheck,
    metadata: {
      apiName: "referencingStatuteProvision",
      displayName: "referencingStatuteProvision",
      pluralDisplayName: "referencingStatuteProvision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provisionId",
});

export const actionRegisterMarketEntryEntity = defineCreateObjectAction({
  objectType: objMarketEntryEntity,
  apiName: "register-market-entry-entity",
  displayName: "Register Market-Entry Entity",
  description: "Creates a new market-entry entity record and initiates the intake phase of the compliance pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    tradeLicenseNumber: reqStr(),
    isAuthorizedRepresentative: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheck,
  apiName: "evaluate-governor-check",
  displayName: "Evaluate Governor Check",
  description: "Runs a single governor check against the current state of a market-entry entity and records the result.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkName: reqStr(),
    priorityOrder: reqInt(),
    isHardViolation: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitEvidenceItem = defineCreateObjectAction({
  objectType: objEvidenceChecklistItem,
  apiName: "submit-evidence-item",
  displayName: "Submit Evidence Item",
  description: "Marks an evidence checklist item as submitted and triggers verification workflow.",
  status: "active",
  parameterConfiguration: {
    checklistItemId: reqStr(),
    itemDescription: reqStr(),
    isRequired: reqBool(),
    isSubmitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger recording a state transition or decision event.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetrieveCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "retrieve-culture-catalog-entry",
  displayName: "Retrieve Culture Catalog Entry",
  description: "Fetches and verifies a culture catalog entry from its cited source URL, recording provenance.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    iso3Code: reqStr(),
    category: reqStr(),
    summary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
