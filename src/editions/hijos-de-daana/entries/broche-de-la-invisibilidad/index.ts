import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "198",
  name: {
    en: "Broche de la Invisibilidad",
    es: "Broche de la Invisibilidad",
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
    "En respuesta a un ataque oponente, un Aliado Sombra de fuerza 3 o menos de tu oponentepasa a tu Línea de Defensa hasta el final del turno y puede ser declarado bloqueador. Al final del turno destrúyelo.",
  flavorText:
    "Ni los poderosos fomores sabrán dónde estoy. Las bestias de la noche nunca podrían darse cuenta de que les robo aquello que más vvaloran.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "shadow",
            kindFlags: ["Ally"],
          },
          duration: "turn",
          maxTargetForce: 3,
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
      responseTriggers: ["attack-ready"],
    },
  ],
  source: {
    recordId: 9055,
    torSlug: "broche_de_la_invisibilidad",
    catalogueName: "broche de la invisibilidad",
  },
} satisfies IMyloCardEntry;
