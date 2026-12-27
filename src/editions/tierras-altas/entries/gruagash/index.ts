import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "246",
  name: {
    en: "Gruagash",
    es: "Gruagash",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Gruagash entra en juego, todos los demás Aliados pierden su habilidad y son barajados.",
  flavorText:
    "El dios picto del sol desata su ira, las llamas quemarán todo, incluso aquello destinado a ser eterno.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["ExcludeSelf"],
          },
          duration: "turn",
        },
        {
          kind: "move-card",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: ["ExcludeSelf"],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "castle",
          placement: "castle-shuffle",
        },
      ],
    },
  ],
  source: {
    recordId: 9103,
    torSlug: "gruagash",
    catalogueName: "gruagash",
  },
} satisfies IMyloCardEntry;
