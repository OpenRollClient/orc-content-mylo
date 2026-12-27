import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "118",
  name: {
    en: "Freeze",
    es: "Congelar",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress"],
  abilityNotes: [
    "In response to an attack, suppress the ability of an opposing Ally through turn end.",
  ],
  abilityTextEs:
    "En respuesta a un ataque, un Aliado oponente pierde su habilidad hasta el final del turno.",
  flavorText:
    "Prisionero de las nieves, no sólo has sido derrotado, también has sido expuesto.",
  rules: {
    flags: ["BattleOnly", "Flash"],
  },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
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
    recordId: 1394,
    torSlug: "congelar",
    catalogueName: "congelar",
    unityArtworkId: 518,
  },
} satisfies IMyloCardEntry;
