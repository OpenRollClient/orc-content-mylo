import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "082",
  name: {
    en: "Nemesis",
    es: "Nemesis",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente juegue una habilidad de Aliado que afecte a Némesis, puedes destruir ese Aliado.",
  flavorText:
    "La venganza tiene rostro de mujer, oscura mensajera de los dioses.",
  behavior: [
    {
      trigger: "when-targeted",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
      optional: 1,
      triggerFilter: {
        side: "opposing",
        kindFlags: ["Ally"],
      },
    },
  ],
  source: {
    recordId: 1594,
    torSlug: "nemesis",
    catalogueName: "nemesis",
  },
} satisfies IMyloCardEntry;
