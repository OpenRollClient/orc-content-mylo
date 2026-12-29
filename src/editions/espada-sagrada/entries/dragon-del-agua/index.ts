import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "021",
  name: {
    en: "Water Dragon",
    es: "Dragón del Agua",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 5,
  force: 5,
  printedKeywords: ["Unblockable"],
  original: { kind: "ally", printedKeywords: [] },
  abilityFamilies: ["protection", "attack-or-block"],
  abilityNotes: [
    "CRPB26-020-144. Unblockable. Your other Dragons ignore opposing Talismans while Water Dragon is in play.",
  ],
  abilityTextEs:
    "Cuando Dragón del Agua entra en juego, los Dragones no pueden ser afectados por Talismanes hasta el final del turno.",
  flavorText:
    "Un acertijo, adivina y vivirás, de lo contrario serás alimento para la criatura más astuta de todo el reino.",
  rules: {
    flags: ["Unblockable"],
    forceModifiers: [
      {
        condition: "other-own-lineage",
        amount: 0,
        lineage: "dragon",
        grantedProtectionFlags: ["ImmuneOpposingTalismans"],
      },
    ],
  },
  source: {
    recordId: 1297,
    torSlug: "dragon-del-agua",
    catalogueName: "dragon del agua",
    unityArtworkId: 421,
  },
} satisfies IMyloCardEntry;
