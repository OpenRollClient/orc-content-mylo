import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "113",
  name: {
    en: "Ettin",
    es: "Ettin",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["search", "play-permission"],
  abilityNotes: [
    "Respond when Ettin is declared as an attacker by optionally finding a Force-2 Ally in your Castle and playing it to defense without payment.",
  ],
  abilityTextEs:
    "En respuesta a que Ettin sea declarado atacante, puedes buscar un Aliado de fuerza 2 en tu mazo castillo y ponerlo en la línea de defensa sin pagar su coste.",
  flavorText:
    "El primer enemigo de Arturo, el Gigante no olvidará a su gentil enemigo.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          maxTargetForce: 2,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Castle"],
            kindFlags: ["Ally"],
            minForce: 2,
          },
          fromZones: ["Castle"],
          toZone: "defense",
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
    recordId: 1389,
    torSlug: "ettin",
    catalogueName: "ettin",
    unityArtworkId: 513,
  },
} satisfies IMyloCardEntry;
