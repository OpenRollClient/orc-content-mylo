import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "035",
  name: {
    en: "High Druid",
    es: "Alto Druida",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: ["The High Druid can only block."],
  abilityTextEs: "Alto Druida sólo puede bloquear.",
  flavorText:
    "Él maestro de los druidas le ha dado la espalda a la civilización y sus engaños. Tan sólo la tierra será testigo de su poder.",
  rules: {
    flags: ["BlockOnly"],
  },
  behavior: [],
  source: {
    recordId: 1311,
    torSlug: "alto-druida",
    catalogueName: "alto druida",
    unityArtworkId: 435,
  },
} satisfies IMyloCardEntry;
