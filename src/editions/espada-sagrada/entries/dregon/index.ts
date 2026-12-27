import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "172",
  name: {
    en: "Dregon",
    es: "Dregon",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 8,
  force: 10,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["If declared as an attacker, destroy Dregon at turn end."],
  abilityTextEs:
    "Si Dregon es declarado atacante, debes destruirlo al final del turno.",
  flavorText:
    "Una criatura de tiempos arcanos ha caído en la tierra, como una gigantesca estrella. ¿Cuál será su misión?.",
  behavior: [
    {
      trigger: "attack",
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
    recordId: 1448,
    torSlug: "dregon",
    catalogueName: "dregon",
    unityArtworkId: 572,
  },
} satisfies IMyloCardEntry;
