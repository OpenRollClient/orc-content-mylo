import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "146",
  name: {
    en: "Morning Star",
    es: "Morning Star",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "modify-force", "attack-or-block"],
  abilityNotes: ["The bearer gains 2 Force and is unblockable."],
  abilityTextEs:
    "El portador de Morning Star gana + 2 a la fuerza y se considera imbloqueable.",
  flavorText:
    "No importa quien seas, un caballero, un rey…caerás ante el peso de mi arma.",
  rules: {
    flags: ["BearerUnblockable"],
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1422,
    torSlug: "morning-star",
    catalogueName: "morning star",
    unityArtworkId: 546,
  },
} satisfies IMyloCardEntry;
