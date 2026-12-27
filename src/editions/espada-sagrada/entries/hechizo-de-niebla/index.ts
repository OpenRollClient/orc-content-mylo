import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "194",
  name: {
    en: "Mist Spell",
    es: "Hechizo de Niebla",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["An opposing Ally cannot block this turn."],
  abilityTextEs: "Un Aliado oponente no puede bloquear durante este turno.",
  flavorText: "La niebla cubrió los campos y todo se volvió oscuridad.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          protectionFlags: ["CannotBlock"],
        },
      ],
    },
  ],
  source: {
    recordId: 1470,
    torSlug: "hechizo-de-niebla",
    catalogueName: "hechizo de niebla",
    unityArtworkId: 594,
  },
} satisfies IMyloCardEntry;
