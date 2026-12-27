import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "100",
  name: {
    en: "Mulvan the Dragon",
    es: "Mulvan el Dragón",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "courtier",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "banish"],
  abilityNotes: [
    "During the Talisman war, optionally double Mulvan's Force and banish him at the end of that turn.",
  ],
  abilityTextEs:
    "En guerra de Talismanes, Mulvan, El Dragón puede duplicar su fuerza. Al final de este turno, destiérralo.",
  flavorText:
    "Su sonrisa quema tus ojos, su risa destruye tus oídos, ¿crees que podrías luchar contra él cuando está enojado?.",
  behavior: [],
  deferredReason:
    "DoubleForce is supported via SetForce, but the engine has no delayed end-of-turn self-banish operation distinct from ScheduleSelfDestruction.",
  source: {
    recordId: 1376,
    torSlug: "mulvan-el-dragon",
    catalogueName: "mulvan el dragon",
    unityArtworkId: 500,
  },
} satisfies IMyloCardEntry;
