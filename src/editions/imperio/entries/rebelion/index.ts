import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Rebelion",
    es: "Rebelion",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Todos los Aliados que son declarados atacantes junto a Espartaco ganan 1 a la fuerza hasta el final del turno.",
  flavorText:
    "Espartaco prepara su lucha, buscar justicia e igualdad jamás ha sido fácil.",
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
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["RequiresAttacking", "ExcludeNamed"],
            zones: ["Attack"],
            cardNameKey: "espartaco",
          },
          duration: "turn",
        },
      ],
      condition: {
        kind: "min-zone-count",
        count: 1,
        kindFlags: ["Ally"],
        zones: ["Attack"],
        side: "own",
        cardNameKey: "espartaco",
      },
    },
  ],
  source: {
    recordId: 8853,
    torSlug: "rebelion",
    catalogueName: "rebelion",
  },
} satisfies IMyloCardEntry;
