import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Stampede",
    es: "Estampida",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "destroy"],
  abilityNotes: [
    "Play at your turn end and choose an opposing Ally.",
    "It must attack during the next turn and is destroyed if it does not attack.",
  ],
  abilityTextEs:
    "En respuesta a finalizar tu turno, juega Estampida. Un Aliado oponente a elección debe atacar en el próximo turno. Si este no ataca es destruido.",
  flavorText:
    "Los caballos salvajes recorren las planicies y los valles de Gales, quien los atrape tendrá al más noble de los animales.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          combatFlags: ["MustAttack"],
          duration: "until-next-turn",
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          ifNoAttack: 1,
          timing: "next-turn-end",
        },
      ],
      responseTriggers: ["final-phase"],
      triggerFilter: {
        side: "own",
      },
    },
  ],
  source: {
    recordId: 1396,
    torSlug: "estampida",
    catalogueName: "estampida",
    unityArtworkId: 520,
  },
} satisfies IMyloCardEntry;
