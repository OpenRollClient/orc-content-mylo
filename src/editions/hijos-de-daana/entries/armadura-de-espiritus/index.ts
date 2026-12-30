import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "199",
  name: {
    en: "Armadura de Espiritus",
    es: "Armadura de Espiritus",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "protection"],
  abilityNotes: [
    "Regroup friendly Allies of up to three Force on a rival attack and protect them through Final.",
  ],
  abilityTextEs:
    "En respuesta a que tu oponente declare ataque, un Aliado de fuerza 3 o menos, vuelve a la Línea de Defensa.",
  flavorText:
    "Herir a sus hombres es imposible pues sus cuerpos están rodeados por los fantasmas de sus víctimas, el escudo más curioso que he visto jamás.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["attack-declaration"],
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          maxTargetForce: 3,
          target: { side: "own", area: "all", lineage: "none", flags: [], kindFlags: ["Ally"] },
          cardFlags: ["Indestructible"],
          duration: "turn",
        },
        {
          kind: "regroup-card",
          amount: 0,
          maxTargetForce: 3,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
            zones: ["Attack"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9056,
    torSlug: "armadura_de_espiritus",
    catalogueName: "armadura de espiritus",
  },
} satisfies IMyloCardEntry;
