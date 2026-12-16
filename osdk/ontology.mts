import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAmaVehicle = defineObject({
  apiName: "AmaVehicle",
  displayName: "Ama Vehicle",
  pluralDisplayName: "Ama Vehicles",
  description: "A registered vehicle in the Itonami Torifune fleet, tracked for emissions and operational status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vehicleTag: str(),
    registrationDate: ts(),
    operationalStatus: str(),
    totalEmissionsKg: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomEmission = defineObject({
  apiName: "DatomEmission",
  displayName: "Datom Emission Record",
  pluralDisplayName: "Datom Emission Records",
  description: "A single emission event recorded against an AmaVehicle, capturing carbon output at a point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    emissionTimestamp: ts(),
    emissionAmountKg: dbl(),
    sourceType: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarbonBalanceRecord = defineObject({
  apiName: "CarbonBalanceRecord",
  displayName: "Carbon Balance Record",
  pluralDisplayName: "Carbon Balance Records",
  description: "Aggregated carbon balance computation for a vehicle or fleet segment, used for regulatory reporting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    computationTimestamp: ts(),
    netBalanceKg: dbl(),
    offsetCredits: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisposalPlan = defineObject({
  apiName: "DisposalPlan",
  displayName: "Disposal Plan",
  pluralDisplayName: "Disposal Plans",
  description: "A plan for decommissioning or repurposing an AmaVehicle, requiring approval before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plannedDate: ts(),
    approved: bool(),
    disposalMethod: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAscentSimulation = defineObject({
  apiName: "AscentSimulation",
  displayName: "Ascent Simulation",
  pluralDisplayName: "Ascent Simulations",
  description: "A simulated ascent run for an AmaVehicle, modeling emissions and performance under varying conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    simulationTimestamp: ts(),
    simulatedEmissionsKg: dbl(),
    altitudeCeilingM: int(),
    completed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A published social media post related to fleet carbon performance or regulatory milestones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publishTimestamp: ts(),
    postContent: str(),
    published: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVehicleEmissions = defineLink({
  apiName: "vehicleEmissions",
  one: {
    object: objAmaVehicle,
    metadata: {
      apiName: "emissionRecords",
      displayName: "emissionRecords",
      pluralDisplayName: "emissionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomEmission,
    metadata: {
      apiName: "parentVehicle",
      displayName: "parentVehicle",
      pluralDisplayName: "parentVehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVehicleCarbonBalance = defineLink({
  apiName: "vehicleCarbonBalance",
  one: {
    object: objAmaVehicle,
    metadata: {
      apiName: "balanceRecords",
      displayName: "balanceRecords",
      pluralDisplayName: "balanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarbonBalanceRecord,
    metadata: {
      apiName: "parentVehicle",
      displayName: "parentVehicle",
      pluralDisplayName: "parentVehicle",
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
      apiName: "parentVehicle",
      displayName: "parentVehicle",
      pluralDisplayName: "parentVehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVehicleAscentSimulation = defineLink({
  apiName: "vehicleAscentSimulation",
  one: {
    object: objAmaVehicle,
    metadata: {
      apiName: "ascentSimulations",
      displayName: "ascentSimulations",
      pluralDisplayName: "ascentSimulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAscentSimulation,
    metadata: {
      apiName: "parentVehicle",
      displayName: "parentVehicle",
      pluralDisplayName: "parentVehicle",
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
      apiName: "parentBalanceRecord",
      displayName: "parentBalanceRecord",
      pluralDisplayName: "parentBalanceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiTorifuneCarbonToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiTorifuneCarbonGovernedRecords",
      displayName: "itonamiTorifuneCarbonGovernedRecords",
      pluralDisplayName: "itonamiTorifuneCarbonGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAmaVehicle,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiTorifuneCarbonToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiTorifuneCarbonDomainItems",
      displayName: "itonamiTorifuneCarbonDomainItems",
      pluralDisplayName: "itonamiTorifuneCarbonDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAmaVehicle,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAmaVehicle = defineCreateObjectAction({
  objectType: objAmaVehicle,
  apiName: "register-ama-vehicle",
  displayName: "Register Ama Vehicle",
  description: "Registers a new vehicle in the Itonami Torifune fleet with initial operational status and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vehicleTag: reqStr(),
    registrationDate: reqTs(),
    operationalStatus: reqStr(),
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
  description: "Aggregates DatomEmission records for a vehicle to produce a net carbon balance computation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    computationTimestamp: reqTs(),
    netBalanceKg: reqDbl(),
    offsetCredits: reqDbl(),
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
  description: "Marks a disposal plan as approved, transitioning it from pending to executable state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plannedDate: reqTs(),
    approved: reqBool(),
    disposalMethod: reqStr(),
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
  description: "Initiates and executes an ascent simulation for a vehicle, modeling emissions under test conditions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    simulationTimestamp: reqTs(),
    simulatedEmissionsKg: reqDbl(),
    altitudeCeilingM: reqInt(),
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
  description: "Publishes a social media post about carbon performance, gated by egressPermitted flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publishTimestamp: reqTs(),
    postContent: reqStr(),
    published: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
