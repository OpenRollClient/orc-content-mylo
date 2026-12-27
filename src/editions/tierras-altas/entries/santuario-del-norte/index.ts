import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "316",
  name: {
    en: "Santuario del Norte",
    es: "Santuario del Norte",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Santuario del Norte esté en juego, todos los bonificadores de fuerza se aplican negativamente.",
  flavorText:
    "Los vikingos se instalaron en el norte, vencieron a los pictos e hicieron pactos con los celtas, juntos formaron los clanes del lejano norte.",
  behavior: [],
  deferredReason:
    "Global continuous aura inverting all positive force bonuses into negative penalties (no force-modifier sign-inversion mechanic in DSL).",
  source: {
    recordId: 9173,
    torSlug: "santuario_del_norte",
    catalogueName: "santuario del norte",
  },
} satisfies IMyloCardEntry;
