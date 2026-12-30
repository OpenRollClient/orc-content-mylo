import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "041",
  name: {
    en: "Ojo Asesino",
    es: "Ojo Asesino",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["destroy"],
  abilityNotes: ["Daana Anniversary. Vigil only. Any opposing Ally is eligible."],
  abilityTextEs: "Destruye un Aliado oponente de raza Olímpico o Héroe.",
  flavorText: "El ojo de Balor destruye todo lo que mira, la perdición de dioses y héroes.",
  rules: { flags: ["VigilOnly"] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8898,
    torSlug: "ojo_asesino",
    catalogueName: "ojo asesino",
  },
} satisfies IMyloCardEntry;
