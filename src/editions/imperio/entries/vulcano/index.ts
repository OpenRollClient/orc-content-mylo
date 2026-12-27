import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "025",
  name: {
    en: "Vulcano",
    es: "Vulcano",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "vassal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Vulcano puede portar más de un Arma, si porta más de 2 Armas es indestructible.",
  flavorText: "Suya son las mejores armas de todo el universo conocido.",
  rules: {
    flags: ["UnlimitedWeapons"],
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 0,
        lineage: "none",
        conditionGate: {
          kind: "has-attached-weapon",
          count: 3,
        },
        grantedCardFlags: ["Indestructible"],
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8818,
    torSlug: "vulcano",
    catalogueName: "vulcano",
  },
} satisfies IMyloCardEntry;
