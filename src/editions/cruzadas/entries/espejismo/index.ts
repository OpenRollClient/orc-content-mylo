import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Espejismo",
    es: "Espejismo",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En guerra de Talismanes, un aliado oponente tiene fuerza 0 hasta el final del turno.",
  flavorText:
    "Una ilusión mata más que mil espadas, destruye el cuerpo, el alma y el espíritu.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "set-force",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 8790,
    torSlug: "espejismo",
    catalogueName: "espejismo",
  },
} satisfies IMyloCardEntry;
