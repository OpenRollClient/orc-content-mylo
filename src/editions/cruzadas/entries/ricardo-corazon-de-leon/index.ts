import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "001",
  name: {
    en: "Ricardo Corazon de Leon",
    es: "Ricardo Corazon de Leon",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu fase de vigilia, y una vez por turno, destierra una carta de tu mano para mirar la de tu oponente y luego elige una carta que no podrá ser jugada en su próximo turno.",
  flavorText:
    "El impetuoso monarca enfrenta los retos que su fé le impone, confiado en el poder de su espada y la ayuda de su dios.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          asCost: 1,
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Any"],
            zones: ["Hand"],
          },
        },
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "opposing",
            denyPlays: 1,
          },
          duration: "until-next-turn",
          nextTurnOnly: 1,
          useName: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Any"],
            zones: ["Hand"],
          },
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 8730,
    torSlug: "ricardo_corazon_de_leon",
    catalogueName: "ricardo corazon de leon",
  },
} satisfies IMyloCardEntry;
