export const REPO_FULL_NAME = "cloud-itonami/app-itonami-torifune" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-torifune-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.torifunecarbonvehicle" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTorifune" as const;
export const ONTOLOGY_DISPLAY_NAME = "Torifune Carbon Balance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking electric vehicle carbon balance, disposal planning, and social engagement across the Torifune fleet management platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/torifune-carbon-vehicle-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AmaVehicle": "entityId",
  "CarbonBalanceRecord": "entityId",
  "DisposalPlan": "entityId",
  "SocialPost": "entityId",
  "DatomEmission": "entityId",
  "AscentSimulation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-ama-vehicle": {
    "objectType": "AmaVehicle",
    "primaryKey": "entityId"
  },
  "compute-carbon-balance": {
    "objectType": "CarbonBalanceRecord",
    "primaryKey": "entityId"
  },
  "approve-disposal-plan": {
    "objectType": "DisposalPlan",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  },
  "run-ascent-simulation": {
    "objectType": "AscentSimulation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
