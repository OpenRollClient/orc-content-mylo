import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "328",
  name: {
    en: "Cleopatra Berenis",
    es: "Cleopatra Berenis",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "vassal",
  cost: 1,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: ["Ra #307. Permanently strengthen another friendly Ally on entry and departure."],
  abilityTextEs:
    "Cuando entra en juego cambia su fuerza por la de un Aliado en juego por el resto del juego.",
  flavorText:
    "Gobernó un año después de su padre, pero fue obligada a casarse con el hombre que habría de asesinarla.",
  behavior: [
    {
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          duration: "permanent",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["ExcludeSelf"],
            kindFlags: ["Ally"],
          },
        },
      ],
      trigger: "enter",
    },
    {
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          select: 1,
          amount: 1,
          duration: "permanent",
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["ExcludeSelf"],
            kindFlags: ["Ally"],
          },
        },
      ],
      trigger: "leave",
    },
  ],
  source: {
    recordId: 9315,
    torSlug: "cleopatra_berenis",
    catalogueName: "cleopatra berenis",
  },
} satisfies IMyloCardEntry;
