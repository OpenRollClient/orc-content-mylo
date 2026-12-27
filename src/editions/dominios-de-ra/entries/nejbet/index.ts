import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "083",
  name: {
    en: "Nejbet",
    es: "Nejbet",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes destruir a Nejbet para que un Aliado de raza Eterno sea Indestructible hasta la Fase Final.",
  flavorText:
    "Protegía al igual que Uadyet al faraón del doble país. Diosa buitre que se convertiría en animal simbólico del Alto Egipto.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "eternal",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["Indestructible"],
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "sacrifice-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1831,
    torSlug: "nejbet",
    catalogueName: "nejbet",
  },
} satisfies IMyloCardEntry;
