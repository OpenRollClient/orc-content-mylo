import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "163",
  name: {
    en: "Nereidas",
    es: "Nereidas",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Nereidas sólo puede ser declarada atacante si tienes Poseidón en juego.",
  flavorText: "Las diosas de las olas, hermosas acompañantes de Poseidón.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-copy",
        amount: 0,
        lineage: "none",
        conditionGate: {
          kind: "controls-named-card",
          count: 1,
          side: "own",
          cardNameKey: "poseidon",
          negated: 1,
        },
        grantedProtectionFlags: ["CannotAttack"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1675,
    torSlug: "nereidas",
    catalogueName: "nereidas",
  },
} satisfies IMyloCardEntry;
