import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "201",
  name: {
    en: "Leprechaun",
    es: "Leprechaun",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "Respond to an attack by reducing the Force of opposing Allies by 1 through turn end.",
  ],
  abilityTextEs:
    "En respuesta a un ataque, juega a Leprechaun para que los Aliados oponentes ganen - 1 a la fuerza hasta el final del turno.",
  flavorText:
    "Extraños y huraños, estos duendes no están interesados en los humanos, excepto quizás por sus zapatos.",
  rules: {
    flags: ["BattleOnly", "Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 1477,
    torSlug: "leprechaun",
    catalogueName: "leprechaun",
    unityArtworkId: 601,
  },
} satisfies IMyloCardEntry;
