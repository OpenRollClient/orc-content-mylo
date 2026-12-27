import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "175",
  name: {
    en: "Pallas",
    es: "Pallas",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Pallas no puede ser declarado atacante si en juego hay un Aliado de raza Olímpico.",
  flavorText:
    "Hijo del infierno y de la luz, su condena será eterna, su alma será prisionera del designio de los dioses.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-copy",
        amount: 0,
        lineage: "none",
        conditionGate: {
          kind: "min-zone-count",
          count: 1,
          lineage: "olympian",
          kindFlags: ["Ally"],
          zones: ["Defense", "Attack"],
          side: "any",
        },
        grantedProtectionFlags: ["CannotAttack"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1687,
    torSlug: "pallas",
    catalogueName: "pallas",
  },
} satisfies IMyloCardEntry;
