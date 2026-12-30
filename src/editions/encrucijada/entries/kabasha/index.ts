import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "269",
  name: {
    en: "Kabasha",
    es: "Kabasha",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: ["uniqueness", "banish", "draw"],
  abilityNotes: ["Each player can exile an Ally once during their Vigil and draw its Force."],
  abilityTextEs:
    "Única. En su Fase de Vigilia, sólo una vez por turno, cada jugador puede desterrar uno de sus Aliados en juego para robar tantas cartas como fuerza tenga ese Aliado.",
  flavorText:
    "Los romanos levantaron este hermoso templo, ¿crees que es muy complicado mantener al pueblo contento? Pues no, Adriano sabe como hacer las cosas.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
          dynamicAmount: "selected-force",
        },
      ],
      activator: "any",
      condition: {
        kind: "during-vigil",
      },
      usesPerTurn: 1,
    },
  ],
  rules: {
    flags: ["Unique"],
  },
  source: {
    recordId: 9256,
    torSlug: "kabasha",
    catalogueName: "kabasha",
  },
} satisfies IMyloCardEntry;
