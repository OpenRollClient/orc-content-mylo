import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "166",
  name: {
    en: "Nugua",
    es: "Nugua",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "restrict-actions"],
  abilityNotes: [],
  rules: {
    flags: ["PlayFromHandOnly"],
    forceModifiers: [
      {
        condition: "self-per-own-graveyard-lineage",
        amount: 1,
        lineage: "dragon",
      },
    ],
  },
  source: {
    legacyId: "nugua_el_reto",
    catalogueName: "NUGUA",
  },
} satisfies IMyloLocalCardEntry;
