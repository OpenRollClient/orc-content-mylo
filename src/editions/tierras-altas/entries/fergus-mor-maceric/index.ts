import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "251",
  name: {
    en: "Fergus Mor Maceric",
    es: "Fergus Mor Maceric",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Fergus Mor MacEric esté en juego, tus demás Aliados de Raza Defensor son Imbloqueables y pueden atacar en el turno que entran en juego.",
  flavorText:
    "El fundador del poderoso reino del Dal Driada; un hombre con espíritu de águila y garras de león.",
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        amount: 0,
        lineage: "defender",
        flags: ["GrantsAttackOnEntry", "GrantsUnblockable"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9108,
    torSlug: "fergus_mor_maceric",
    catalogueName: "fergus mor maceric",
  },
} satisfies IMyloCardEntry;
