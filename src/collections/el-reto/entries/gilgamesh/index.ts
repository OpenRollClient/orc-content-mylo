import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "056",
  name: {
    en: "Gilgamesh",
    es: "Gilgamesh",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["protection", "weapon-attachment"],
  abilityNotes: [],
  rules: {
    flags: ["CannotBearWeapon"],
    protectionFlags: ["LeaveOnlyByCombat"],
  },
  source: {
    legacyId: "gilgamesh_el_reto",
    catalogueName: "GILGAMESH",
  },
} satisfies IMyloLocalCardEntry;
