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
  printedKeywords: [],
  abilityFamilies: ["protection"],
  abilityNotes: [
    "On entry, give Dragons immunity to Talismans through turn end.",
  ],
  abilityTextEs:
    "Cuando Dragón del Agua entra en juego, los Dragones no pueden ser afectados por Talismanes hasta el final del turno.",
  flavorText:
    "Un acertijo, adivina y vivirás, de lo contrario serás alimento para la criatura más astuta de todo el reino.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "dragon",
            flags: [],
          },
          duration: "turn",
          protectionFlags: ["ImmuneTalismans"],
        },
      ],
    },
  ],
  source: {
    recordId: 1297,
    torSlug: "dragon-del-agua",
    catalogueName: "dragon del agua",
    unityArtworkId: 421,
  },
} satisfies IMyloCardEntry;
