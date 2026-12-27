import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "169",
  name: {
    en: "Eagle Drake",
    es: "Draco Águila",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["This Dragon is unblockable."],
  abilityTextEs: "Draco Águila se considera imbloqueable.",
  flavorText:
    "Una inocente criatura que vive en los ríos de agua clara, cazando salmones para vivir, su poder radica en su indiferencia a todo lo humano.",
  rules: {
    flags: ["Unblockable"],
  },
  behavior: [],
  source: {
    recordId: 1445,
    torSlug: "draco-guila",
    catalogueName: "draco guila",
    unityArtworkId: 569,
  },
} satisfies IMyloCardEntry;
