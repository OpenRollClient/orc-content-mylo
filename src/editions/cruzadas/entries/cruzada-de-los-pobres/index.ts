import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Cruzada de los Pobres",
    es: "Cruzada de los Pobres",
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
    "En tu fase de vigilia, si todos tus aliados en juego tienen fuerza 2 ó menos, puedes destruirlos y tu oponente no podrá atacar el próximo turno.",
  flavorText:
    "¿Qué fue de esas almas puras que partieron en busca de Tierra Santa?.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "restrict-action",
          amount: 1,
          restrictionFlags: ["NoAttack"],
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
          },
          duration: "until-next-turn",
        },
      ],
      condition: {
        kind: "all-allies-match",
        side: "own",
        lineage: "none",
        maxForce: 2,
      },
    },
  ],
  rules: {
    flags: ["VigilOnly"],
  },
  source: {
    recordId: 8793,
    torSlug: "cruzada_de_los_pobres",
    catalogueName: "cruzada de los pobres",
  },
} satisfies IMyloCardEntry;
