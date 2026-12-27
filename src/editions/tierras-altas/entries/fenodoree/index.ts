import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "329",
  name: {
    en: "Fenodoree",
    es: "Fenodoree",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Fenodoree entra en juego, si tu oponente tiene en juego Afrodita, puedes tomarla y ponerla en tu linea de defensa. En la face final Afrodita vuelve a la Linea de Ataque oponente y Fenodoree debe ser desterrado.",
  flavorText:
    "Fue exiliado de Tier-na-oge por bailar con damas mortales. ÀquiŽn quiere la paz eterna si en este mundo hay tanta belleza?",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            cardNameKey: "afrodita",
          },
          duration: "permanent",
          optional: 1,
        },
        {
          kind: "steal-control",
          amount: 1,
          binding: "selection",
          timing: "turn-end",
          forOpponent: 1,
          duration: "permanent",
          toZone: "attack",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            cardNameKey: "afrodita",
          },
        },
        {
          kind: "banish",
          amount: 1,
          binding: "selection",
          timing: "turn-end",
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9186,
    torSlug: "fenodoree",
    catalogueName: "fenodoree",
  },
} satisfies IMyloCardEntry;
