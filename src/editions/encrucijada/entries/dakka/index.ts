import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "270",
  name: {
    en: "Dakka",
    es: "Dakka",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Las Armas no pueden ser anuladas ni afectadas por habilidades oponentes.",
  flavorText:
    "Prolomeo ll construyó este templo para honrar al gran rey Etiope Arkamani. Finalmente Augusto lo terminaría y le daría su gloria eterna.",
  behavior: [],
  deferredReason:
    "Requires a continuous aura granting CannotBeCountered to Weapon cards in Hand (auras currently apply only while isInPlay).",
  source: {
    recordId: 9257,
    torSlug: "dakka",
    catalogueName: "dakka",
  },
} satisfies IMyloCardEntry;
