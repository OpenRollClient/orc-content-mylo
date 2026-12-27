import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "097",
  name: {
    en: "Epicureo el Sabio",
    es: "Epicureo el Sabio",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El siguiente turno que Epicureo, El Sabio entra en juego, tu oponente no puede jugar con su Cementerio ni su Zona de Destierro.",
  flavorText:
    "¿Negar a los sentidos todo aquello que los hace feliz? ¡No cuenten conmigo!.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "opposing",
            denyZones: ["Graveyard", "Banished"],
          },
          duration: "until-next-turn",
          nextTurnOnly: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1609,
    torSlug: "epicureo-el-sabio",
    catalogueName: "epicureo el sabio",
  },
} satisfies IMyloCardEntry;
