export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-are" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aremarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Are" as const;
export const ONTOLOGY_DISPLAY_NAME = "UAE Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the United Arab Emirates public-sector market-entry and procurement compliance pipeline, covering entity registration, statute compliance, culture catalog provenance, and the sev" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/are-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryEntity": "entityId",
  "StatuteProvision": "provisionId",
  "CultureCatalogEntry": "entryId",
  "GovernorCheck": "checkId",
  "AuditLedgerEntry": "ledgerEntryId",
  "EvidenceChecklistItem": "checklistItemId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "evaluate-governor-check": {
    "objectType": "GovernorCheck",
    "primaryKey": "checkId"
  },
  "submit-evidence-item": {
    "objectType": "EvidenceChecklistItem",
    "primaryKey": "checklistItemId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "retrieve-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
