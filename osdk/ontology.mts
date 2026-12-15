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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-mdg under ADR-2608130100 and ADR-0093.",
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

export const objEligibilityActor = defineObject({
  apiName: "EligibilityActor",
  displayName: "Eligibility Actor",
  pluralDisplayName: "Eligibility Actors",
  description: "A natural or legal person registered in the ARMP Liste des personnes physiques et morales inéligibles à la commande publique (Article 90 §IX-X).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalForm: str(),
    nif: str(),
    rcsNumber: str(),
    isIneligible: bool(),
    lastScreenedAt: ts(),
    operationId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A discrete phase in the public-procurement lifecycle as defined by Loi n°2016-055 du 25 janvier 2017 (Code des Marchés Publics).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseCode: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    startedAt: ts(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The governor actor that orchestrates eligibility checks, phase transitions, and audit-ledger writes for a market-entry workflow.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    jurisdictionIso3166: str(),
    governorVersion: str(),
    isActive: bool(),
    lastAuditAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryOperation = defineObject({
  apiName: "MarketEntryOperation",
  displayName: "Market-Entry Operation",
  pluralDisplayName: "Market-Entry Operations",
  description: "A single market-entry operation instance managed by the compliance governor, tracking the full lifecycle from registration through procurement participation.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    status: str(),
    simulatedScore: dbl(),
    completedAt: ts(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteRecord = defineObject({
  apiName: "StatuteRecord",
  displayName: "Statute Record",
  pluralDisplayName: "Statute Records",
  description: "A governed statute or regulatory reference from the statute/facts.cljk catalog, used to validate procurement-phase rules.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    articleNumber: str(),
    legalInstrument: str(),
    isEnforced: bool(),
    enactedAt: ts(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFact = defineObject({
  apiName: "CultureFact",
  displayName: "Culture Fact",
  pluralDisplayName: "Culture Facts",
  description: "A governed cultural or contextual fact from the culture/facts.cljk catalog, providing jurisdiction-specific metadata for market-entry decisions.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factCategory: str(),
    sourceUrl: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernorOverseesOperation = defineLink({
  apiName: "governorOverseesOperation",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "managedOperations",
      displayName: "managedOperations",
      pluralDisplayName: "managedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryOperation,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkOperationReferencesPhase = defineLink({
  apiName: "operationReferencesPhase",
  one: {
    object: objMarketEntryOperation,
    metadata: {
      apiName: "phaseReferences",
      displayName: "phaseReferences",
      pluralDisplayName: "phaseReferences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "referencingOperations",
      displayName: "referencingOperations",
      pluralDisplayName: "referencingOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkOperationInvolvesActor = defineLink({
  apiName: "operationInvolvesActor",
  one: {
    object: objMarketEntryOperation,
    metadata: {
      apiName: "involvedActors",
      displayName: "involvedActors",
      pluralDisplayName: "involvedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEligibilityActor,
    metadata: {
      apiName: "involvingOperation",
      displayName: "involvingOperation",
      pluralDisplayName: "involvingOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkPhaseValidatedByStatute = defineLink({
  apiName: "phaseValidatedByStatute",
  one: {
    object: objProcurementPhase,
    metadata: {
      apiName: "validatingStatutes",
      displayName: "validatingStatutes",
      pluralDisplayName: "validatingStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "validatedPhases",
      displayName: "validatedPhases",
      pluralDisplayName: "validatedPhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkActorScreenedByGovernor = defineLink({
  apiName: "actorScreenedByGovernor",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "screenedActors",
      displayName: "screenedActors",
      pluralDisplayName: "screenedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEligibilityActor,
    metadata: {
      apiName: "screeningGovernor",
      displayName: "screeningGovernor",
      pluralDisplayName: "screeningGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionScreenActorEligibility = defineCreateObjectAction({
  objectType: objEligibilityActor,
  apiName: "screen-actor-eligibility",
  displayName: "Screen Actor Eligibility",
  description: "Runs the ARMP ineligibility-list check (Article 90 §IX-X) against an eligibility actor and updates the isIneligible flag and lastScreenedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalForm: reqStr(),
    nif: reqStr(),
    rcsNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Transitions a procurement phase to its next sequential phase, validating that the required statute provisions are enforced before allowing the transition.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseCode: reqStr(),
    sequenceOrder: reqInt(),
    isMandatory: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateMarketEntryOperation = defineCreateObjectAction({
  objectType: objMarketEntryOperation,
  apiName: "initiate-market-entry-operation",
  displayName: "Initiate Market-Entry Operation",
  description: "Creates a new market-entry operation, links it to the compliance governor, and sets the initial status to pending.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    status: reqStr(),
    simulatedScore: reqDbl(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSimulatedAdvisory = defineCreateObjectAction({
  objectType: objMarketEntryOperation,
  apiName: "run-simulated-advisory",
  displayName: "Run Simulated Advisory",
  description: "Executes the marketentryllm mock advisor simulation against the operation and writes the resulting simulatedScore.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    status: reqStr(),
    simulatedScore: reqDbl(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCultureFact = defineCreateObjectAction({
  objectType: objCultureFact,
  apiName: "verify-culture-fact",
  displayName: "Verify Culture Fact",
  description: "Re-verifies a culture fact against its authoritative source URL and updates the isVerified flag and verifiedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factCategory: reqStr(),
    sourceUrl: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
