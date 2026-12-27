import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "348",
  name: {
    en: "Fantasmas Dorados",
    es: "Fantasmas Dorados",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Todos tus aliados pueden ser declarados Atacantes. Al finalizar el turno deben ser destruidos.",
  flavorText:
    "Ayer fuiste un campeon. Hoy seras un recuerdo, un sue–o que nos inspire en el campo de batalla.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          cardFlags: ["AttackOnEntry"],
          duration: "turn",
        },
        {
          kind: "destroy",
          amount: 1,
          timing: "turn-end",
          binding: "selection",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9205,
    torSlug: "fantasmas_dorados",
    catalogueName: "fantasmas dorados",
  },
} satisfies IMyloCardEntry;
