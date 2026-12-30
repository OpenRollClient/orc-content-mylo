import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "001",
  name: {
    en: "Julio Cesar",
    es: "Julio Cesar",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: ["Unique"],
  abilityFamilies: ["uniqueness", "modify-force", "attack-or-block"],
  abilityNotes: ["Hellenic anniversary #045. Cost updated to 5 Gold."],
  abilityTextEs:
    "Carta Única. Mientras Julio César esté en juego, todos tus demás Aliados ganan 1 a la fuerza y son imbloqueables.",
  flavorText: "Un hombre será el imperio, su fuerza dará vida a occidente.",
  rules: {
    flags: ["Unique"],
    forceModifiers: [
      {
        condition: "other-own-allies",
        amount: 1,
        lineage: "none",
        flags: ["GrantsUnblockable"],
      },
    ],
  },
  source: {
    recordId: 8794,
    torSlug: "julio_cesar",
    catalogueName: "julio cesar",
  },
} satisfies IMyloCardEntry;
