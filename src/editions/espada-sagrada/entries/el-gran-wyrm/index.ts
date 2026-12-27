import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "The Great Wyrm",
    es: "El Gran Wyrm",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 6,
  force: 4,
  printedKeywords: ["Errante"],
  abilityFamilies: ["uniqueness", "modify-force", "attack-or-block"],
  abilityNotes: [
    "Limit the controller to one Great Wyrm in play.",
    "Your other Dragons gain 1 Force and can attack on entry while it remains in play.",
  ],
  abilityTextEs:
    "Sólo puedes tener en juego a un El Gran Wyrm. Mientras esté en juego, tus demás Dragones ganan + 1 a la fuerza y pueden atacar cuando entran en juego.",
  flavorText:
    "Abajo, en el corazón de la tierra, un viejo Dios planea sus movimientos, mientras sus hijos realizan sus sueños.",
  rules: {
    flags: ["Errante"],
    forceModifiers: [
      {
        condition: "other-own-lineage",
        amount: 1,
        lineage: "dragon",
        flags: ["GrantsAttackOnEntry"],
      },
    ],
  },
  behavior: [],
  original: {
    kind: "ally",
    printedKeywords: [],
  },
  source: {
    recordId: 1291,
    torSlug: "el-gran-wyrm",
    catalogueName: "el gran wyrm",
    unityArtworkId: 415,
  },
} satisfies IMyloCardEntry;
