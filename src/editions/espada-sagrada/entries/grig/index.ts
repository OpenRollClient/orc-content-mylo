import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "191",
  name: {
    en: "Grig",
    es: "Grig",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "During the Talisman war, give one of your Allies 2 Force through turn end.",
  ],
  abilityTextEs:
    "En guerra de Talismanes, uno de tus Aliados gana + 2 a la fuerza hasta el final del turno.",
  flavorText:
    "Estas criaturas similares a grillos, son los encargados del rocío de la mañana, y de la lluvia primaveral; pero ellos prefieren verse a si mismos como ingenieros del clima.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1467,
    torSlug: "grig",
    catalogueName: "grig",
    unityArtworkId: 591,
  },
} satisfies IMyloCardEntry;
