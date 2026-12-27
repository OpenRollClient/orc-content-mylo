import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Momificacion",
    es: "Momificacion",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que un Aliado sea destruido o desterrado, juega Momificación para prevenirlo, este Aliado pierde su Habilidad por el resto del juego.",
  flavorText:
    "No es amor a la muerte, es el deseo infinito de amar a quien se ha querido en vida. No es miedo al más allá, es saber que existe un más allá.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "destruction",
        },
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
        },
      ],
      responseTriggers: ["destruction"],
    },
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "prevent-effect",
          amount: 1,
          duration: "immediate",
          preventKind: "banish",
        },
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "permanent",
        },
      ],
      responseTriggers: ["banish"],
    },
  ],
  source: {
    recordId: 1791,
    torSlug: "momificacion",
    catalogueName: "momificacion",
  },
} satisfies IMyloCardEntry;
