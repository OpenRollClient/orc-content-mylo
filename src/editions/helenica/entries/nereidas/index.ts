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
  cost: 1,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["Helénica Aniversario #257. Needs two other friendly Olympians to attack."],
  abilityTextEs: "Nereidas sólo puede ser declarada atacante si tienes Poseidón en juego.",
  flavorText: "Las diosas de las olas, hermosas acompañantes de Poseidón.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-copy",
        amount: 0,
        lineage: "none",
        conditionGate: {
          kind: "min-own-lineage-in-play",
          count: 3,
          side: "own",
          lineage: "olympian",
          negated: 1,
        },
        grantedProtectionFlags: ["CannotAttack"],
      },
    ],
  },
  source: {
    recordId: 1675,
    torSlug: "nereidas",
    catalogueName: "nereidas",
  },
} satisfies IMyloCardEntry;
