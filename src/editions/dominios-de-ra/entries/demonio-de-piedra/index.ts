import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Demonio de Piedra",
    es: "Demonio de Piedra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress", "destroy", "attack-or-block"],
  abilityNotes: [
    "Relatos de Dominios de Ra. Respond to your own block declaration. Suppress all blocked attackers before destroying them.",
  ],
  abilityTextEs:
    "En respuesta a tu Declaración de Bloqueo, juega Demonio de Piedra para que todos los Aliados oponentes declarados atacantes pierdan su Habilidad y 1 a la fuerza hasta la Fase Final.",
  flavorText:
    "Creado por el poderoso Seth. Castigará con la fuerza del rayo y la ira del fuego. Has cometido el peor de los pecados: Soñar.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["block-declaration"],
      triggerFilter: { side: "own" },
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          duration: "turn",
          target: {
            area: "all",
            side: "opposing",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Attack"],
            blockedAttacker: 1,
          },
        },
        {
          kind: "destroy",
          amount: 1,
          target: {
            area: "all",
            side: "opposing",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Attack"],
            blockedAttacker: 1,
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1807,
    torSlug: "demonio-de-piedra",
    catalogueName: "demonio de piedra",
  },
} satisfies IMyloCardEntry;
