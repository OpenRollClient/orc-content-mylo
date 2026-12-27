import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "034",
  name: {
    en: "Lady of the Lake",
    es: "La Dama del Lago",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "royal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["search", "play-permission", "weapon-attachment"],
  abilityNotes: [
    "On entry, optionally find a Weapon in your Castle or graveyard and play it without paying its cost.",
  ],
  abilityTextEs:
    "Cuando La Dama del Lago entra en juego, puedes buscar un arma en tu mazo castillo o cementerio y ponerla en juego sin pagar su coste.",
  flavorText:
    "Dulce dama, permíteme ver tu rostro en un nuevo amanecer, entrégame la fuerza para encontrar la justicia en el corazón del humano.",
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
            flags: [],
            zones: ["Castle", "Graveyard"],
            kindFlags: ["Weapon"],
          },
          fromZones: ["Castle", "Graveyard"],
          toZone: "attached",
          placement: "free-play",
          minCount: 0,
          maxCount: 1,
          optional: 1,
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1310,
    torSlug: "la-dama-del-lago",
    catalogueName: "la dama del lago",
    unityArtworkId: 434,
  },
} satisfies IMyloCardEntry;
