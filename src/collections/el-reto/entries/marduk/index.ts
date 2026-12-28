import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Marduk",
    es: "Marduk",
  },
  kind: "ally",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
  rules: {
    auras: [
      {
        side: "own",
        selfOnly: 1,
        forceDelta: 3,
        condition: {
          kind: "min-zone-count",
          side: "any",
          lineage: "dragon",
          count: 1,
          kindFlags: ["Ally"],
          zones: ["Defense", "Attack"],
        },
      },
    ],
  },
  source: {
    legacyId: "marduk_el_reto",
    catalogueName: "MARDUK",
  },
} satisfies IMyloLocalCardEntry;
