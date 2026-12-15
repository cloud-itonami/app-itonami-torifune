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
  description: "Common governed interface for cloud-itonami/app-itonami-torifune under ADR-2608130100 and ADR-0093.",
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

export const objAmaVehicle = defineObject({
  apiName: "AmaVehicle",
  displayName: "AMA Vehicle",
  pluralDisplayName: "AMA Vehicles",
  description: "An electric vehicle registered in the Torifune fleet, tracked for carbon balance and operational status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vehicleModel: str(),
    batteryCapacityKwh: dbl(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarbonBalanceRecord = defineObject({
  apiName: "CarbonBalanceRecord",
  displayName: "Carbon Balance Record",
  pluralDisplayName: "Carbon Balance Records",
  description: "A computed carbon balance entry for a vehicle over a given period, used for emissions tracking and offset verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    balancePeriodStart: ts(),
    balancePeriodEnd: ts(),
    netCarbonGrams: dbl(),
    offsetCredits: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisposalPlan = defineObject({
  apiName: "DisposalPlan",
  displayName: "Disposal Plan",
  pluralDisplayName: "Disposal Plans",
  description: "A plan for end-of-life disposal or recycling of a vehicle, including component recovery targets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plannedDisposalDate: ts(),
    recoveryRatePercent: dbl(),
    disposalMethod: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social media post related to fleet operations, carbon milestones, or vehicle lifecycle events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    publishedAt: ts(),
    engagementCount: int(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomEmission = defineObject({
  apiName: "DatomEmission",
  displayName: "Datom Emission",
  pluralDisplayName: "Datom Emissions",
  description: "A datom-level emission event in the Kotoba S-form data pipeline, representing a single fact assertion or retraction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    emittedAt: ts(),
    datomAttribute: str(),
    datomValue: str(),
    isRetraction: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAscentSimulation = defineObject({
  apiName: "AscentSimulation",
  displayName: "Ascent Simulation",
  pluralDisplayName: "Ascent Simulations",
  description: "A simulation run modeling vehicle performance and energy consumption under varying conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    simulatedDistanceKm: dbl(),
    energyConsumedKwh: dbl(),
    completedAt: ts(),
    isSuccessful: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVehicleCarbonBalance = defineLink({
  apiName: "vehicleCarbonBalance",
  one: {
    object: objAmaVehicle,
    metadata: {
      apiName: "carbonBalanceRecords",
      displayName: "carbonBalanceRecords",
      pluralDisplayName: "carbonBalanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarbonBalanceRecord,
    metadata: {
      apiName: "vehicle",
      displayName: "vehicle",
      pluralDisplayName: "vehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVehicleDisposalPlan = defineLink({
  apiName: "vehicleDisposalPlan",
  one: {
    object: objAmaVehicle,
    metadata: {
      apiName: "disposalPlans",
      displayName: "disposalPlans",
      pluralDisplayName: "disposalPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisposalPlan,
    metadata: {
      apiName: "vehicle",
      displayName: "vehicle",
      pluralDisplayName: "vehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCarbonBalanceSocialPost = defineLink({
  apiName: "carbonBalanceSocialPost",
  one: {
    object: objCarbonBalanceRecord,
    metadata: {
      apiName: "socialPosts",
      displayName: "socialPosts",
      pluralDisplayName: "socialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "carbonBalanceRecord",
      displayName: "carbonBalanceRecord",
      pluralDisplayName: "carbonBalanceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDatomEmissionVehicle = defineLink({
  apiName: "datomEmissionVehicle",
  one: {
    object: objDatomEmission,
    metadata: {
      apiName: "vehicle",
      displayName: "vehicle",
      pluralDisplayName: "vehicle",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAmaVehicle,
    metadata: {
      apiName: "datomEmissions",
      displayName: "datomEmissions",
      pluralDisplayName: "datomEmissions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAscentSimulationVehicle = defineLink({
  apiName: "ascentSimulationVehicle",
  one: {
    object: objAscentSimulation,
    metadata: {
      apiName: "vehicle",
      displayName: "vehicle",
      pluralDisplayName: "vehicle",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAmaVehicle,
    metadata: {
      apiName: "ascentSimulations",
      displayName: "ascentSimulations",
      pluralDisplayName: "ascentSimulations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAmaVehicle = defineCreateObjectAction({
  objectType: objAmaVehicle,
  apiName: "register-ama-vehicle",
  displayName: "Register AMA Vehicle",
  description: "Registers a new electric vehicle into the Torifune fleet with initial battery capacity and activation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vehicleModel: reqStr(),
    batteryCapacityKwh: reqDbl(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeCarbonBalance = defineCreateObjectAction({
  objectType: objCarbonBalanceRecord,
  apiName: "compute-carbon-balance",
  displayName: "Compute Carbon Balance",
  description: "Calculates the net carbon balance for a vehicle over a specified period and marks it as pending verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    balancePeriodStart: reqTs(),
    balancePeriodEnd: reqTs(),
    netCarbonGrams: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDisposalPlan = defineCreateObjectAction({
  objectType: objDisposalPlan,
  apiName: "approve-disposal-plan",
  displayName: "Approve Disposal Plan",
  description: "Approves a pending disposal plan, setting the approval flag and scheduling the disposal date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plannedDisposalDate: reqTs(),
    recoveryRatePercent: reqDbl(),
    disposalMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Publishes a draft social post, setting the published flag and recording the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    publishedAt: reqTs(),
    engagementCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunAscentSimulation = defineCreateObjectAction({
  objectType: objAscentSimulation,
  apiName: "run-ascent-simulation",
  displayName: "Run Ascent Simulation",
  description: "Initiates and executes an ascent simulation for a vehicle, recording energy consumption and distance metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    simulatedDistanceKm: reqDbl(),
    energyConsumedKwh: reqDbl(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
