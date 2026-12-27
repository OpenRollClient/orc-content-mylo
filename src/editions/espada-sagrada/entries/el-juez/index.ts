import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "198",
  name: {
    en: "The Judge",
    es: "El Juez",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress"],
  abilityNotes: [
    "During your vigil, choose an opposing Ally and suppress its ability through turn end.",
  ],
  abilityTextEs:
    "En tu fase de vigilia, elige un Aliado oponente para que pierda su habilidad hasta el final del turno.",
  flavorText:
    "Los jueces de Arturo recorren el reino impartiendo justicia, de cuando en vez tienen tiempo de descansar y alimentarse como manda el rey.",
  rules: {
    flags: ["VigilOnly"],
  },
  behavior: [
    {
      trigger: "enter",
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
    },
  ],
  source: {
    recordId: 1474,
    torSlug: "el-juez",
    catalogueName: "el juez",
    unityArtworkId: 598,
  },
} satisfies IMyloCardEntry;
