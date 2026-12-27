import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "176",
  name: {
    en: "Elven Archer",
    es: "Arquero Elfo",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["If declared as a blocker, destroy this Archer at turn end."],
  abilityTextEs:
    "Si Arquero Elfo es declarado bloqueador, destrúyelo al final del turno.",
  flavorText:
    "El bosque de Malahaut es un lugar mágico, criaturas de encanto se esconden bajo las raíces de los árboles, esperando un nuevo amanecer.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "schedule-self-destruction",
          amount: 0,
        },
      ],
    },
  ],
  source: {
    recordId: 1452,
    torSlug: "arquero-elfo",
    catalogueName: "arquero elfo",
    unityArtworkId: 576,
  },
} satisfies IMyloCardEntry;
