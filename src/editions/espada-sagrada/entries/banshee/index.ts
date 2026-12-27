import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "105",
  name: {
    en: "Banshee",
    es: "Banshee",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "On entry, optionally choose an opposing Ally.",
    "It cannot attack while Banshee remains in play.",
  ],
  abilityTextEs:
    "Cuando entra en juego, puedes elegir un Aliado oponente para que no pueda atacar mientras Banshee esté en juego.",
  flavorText:
    "Debes temerle a ese canto que congela las venas, bella fantasma de los bosques, puede tomar tu alma, luego tomara tu piel.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "while-source-in-play",
          protectionFlags: ["CannotAttack"],
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1381,
    torSlug: "banshee",
    catalogueName: "banshee",
    unityArtworkId: 505,
  },
} satisfies IMyloCardEntry;
