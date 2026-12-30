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
  cost: 1,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [],
  abilityTextEs: "Un Aliado oponente no puede bloquear durante este turno.",
  flavorText: "La niebla cubrió los campos y todo se volvió oscuridad.",

  rules: { flags: ["Flash"] },
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      responseTriggers: ["attack-declaration", "block-declaration"],
      triggerFilter: { side: "opposing" },
      operations: [
        {
          kind: "cancel-ability-or-attack",
          amount: 1,
          cancelDeclaration: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
        },
        { kind: "draw", amount: 1, optional: 1, dynamicAmount: "selected-count" },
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
