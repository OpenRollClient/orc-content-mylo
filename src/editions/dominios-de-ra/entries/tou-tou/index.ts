import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "202",
  name: {
    en: "Tou Tou",
    es: "Tou Tou",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Todos tus Aliados declarados bloqueadores son Indestructibles hasta la Fase Final.",
  flavorText:
    "¡Beberé de tu sangre, enemigo mío! ¡Nunca tocarás el cuerpo de los inocentes! Soy el defensor de mi madre.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["RequiresBlocking"],
          },
          duration: "turn",
          cardFlags: ["Indestructible"],
        },
      ],
    },
  ],
  source: {
    recordId: 1950,
    torSlug: "tou-tou",
    catalogueName: "tou tou",
  },
} satisfies IMyloCardEntry;
