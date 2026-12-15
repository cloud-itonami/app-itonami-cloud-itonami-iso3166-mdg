export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mdg" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mdgmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mdg" as const;
export const ONTOLOGY_DISPLAY_NAME = "Madagascar Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Republic of Madagascar (MDG) public-procurement compliance actors, covering ARMP eligibility screening, EDBM/DGI business registration, and market-entry phase orchestration under" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mdg-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EligibilityActor": "entityId",
  "ProcurementPhase": "phaseId",
  "ComplianceGovernor": "governorId",
  "MarketEntryOperation": "operationId",
  "StatuteRecord": "statuteId",
  "CultureFact": "factId"
} as const;
export const ACTION_BINDINGS = {
  "screen-actor-eligibility": {
    "objectType": "EligibilityActor",
    "primaryKey": "entityId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  },
  "initiate-market-entry-operation": {
    "objectType": "MarketEntryOperation",
    "primaryKey": "operationId"
  },
  "run-simulated-advisory": {
    "objectType": "MarketEntryOperation",
    "primaryKey": "operationId"
  },
  "verify-culture-fact": {
    "objectType": "CultureFact",
    "primaryKey": "factId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
