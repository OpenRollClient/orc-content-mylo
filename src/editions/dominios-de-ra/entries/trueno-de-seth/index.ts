import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "191",
  name: {
    en: "Trueno de Seth",
    es: "Trueno de Seth",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Seth sea declarado atacante, juega Trueno de Seth para que tu oponente bote 3 cartas.",
  flavorText:
    "Ruge, señor de la guerra, el caos y las sombras. Ruge tan fuerte que el mismo dios sol te tema. Que todos sepan tu gloria, tu triunfo y tu odio.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
      condition: {
        kind: "min-zone-count",
        count: 1,
        kindFlags: ["Ally"],
        zones: ["Attack"],
        side: "any",
        cardNameKey: "seth",
      },
    },
  ],
  source: {
    recordId: 1939,
    torSlug: "trueno-de-seth",
    catalogueName: "trueno de seth",
  },
} satisfies IMyloCardEntry;
