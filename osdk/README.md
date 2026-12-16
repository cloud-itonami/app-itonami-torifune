<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-torifune — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-torifune-v1`
- **Display Name**: Itonami Torifune Carbon Ledger
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiTorifuneCarbonToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiTorifuneCarbonToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AmaVehicle` (PK: `entityId`) — A registered vehicle in the Itonami Torifune fleet, tracked for emissions and operational status.
- `DatomEmission` (PK: `entityId`) — A single emission event recorded against an AmaVehicle, capturing carbon output at a point in time.
- `CarbonBalanceRecord` (PK: `entityId`) — Aggregated carbon balance computation for a vehicle or fleet segment, used for regulatory reporting.
- `DisposalPlan` (PK: `entityId`) — A plan for decommissioning or repurposing an AmaVehicle, requiring approval before execution.
- `AscentSimulation` (PK: `entityId`) — A simulated ascent run for an AmaVehicle, modeling emissions and performance under varying conditions.
- `SocialPost` (PK: `entityId`) — A published social media post related to fleet carbon performance or regulatory milestones.
