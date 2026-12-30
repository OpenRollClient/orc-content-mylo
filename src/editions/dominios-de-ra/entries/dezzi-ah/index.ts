import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "137",
  name: {
    en: "Dezzi Ah",
    es: "Dezzi Ah",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "search"],
  abilityNotes: [
    "Ra #265. Bearer gains two Force. On entry you may fetch a namesake Weapon from the Castle to your hand.",
  ],
  abilityTextEs:
    "El portador de Dehesilla gana 2 a la fuerza. En respuesta a que su portador haga daño, puedes buscar una copia de esta carta en tu Mazo Castillo y ponerla en juego.",
  flavorText:
    "Es momento de combatir y defender lo que crees justo. El mañana no existe para un guerrero.",
  rules: { forceModifiers: [{ amount: 2, condition: "bearer", lineage: "none" }] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["MatchSelfName"],
            zones: ["Castle"],
            kindFlags: ["Weapon"],
          },
          fromZones: ["Castle"],
          toZone: "hand",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1885,
    torSlug: "dezzi-ah",
    catalogueName: "dezzi ah",
  },
} satisfies IMyloCardEntry;
