import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "206",
  name: {
    en: "No Mas Juegos",
    es: "No Mas Juegos",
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
    "En respuesta a que cualquier jugador declare ataque, juega No más Juegos para que los jugadores se salten la Guerra de Talismanes.",
  flavorText:
    "El golpe fatal de Seth fue fuerte, pero no lo suficiente para aniquilar a Apophis. Había terminado el tiempo del ensayo, sólo nos queda combatir.",
  rules: {
    flags: ["Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "combat",
          restrictionFlags: ["NoTalismans"],
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 1954,
    torSlug: "no-mas-juegos",
    catalogueName: "no mas juegos",
  },
} satisfies IMyloCardEntry;
