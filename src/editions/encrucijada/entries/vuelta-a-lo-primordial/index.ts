import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "262",
  name: {
    en: "Vuelta a Lo Primordial",
    es: "Vuelta a Lo Primordial",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Única. Todos los jugadores eligen una carta de cada tipo que tengan en juego, todas las demás cartas pierden su habilidad y son barajadas. Cada jugador roba o descarta cartas de su Mano hasta tener 8 cartas.",
  flavorText:
    "¿No era eso lo que buscabas? ¿Descubrir el origen, el principio de todo? Pues bien, ahí está. Eres parte del barro prímigenio de la vida.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          toZone: "castle",
          placement: "castle-shuffle",
          fromZones: ["AllPlay"],
          target: {
            side: "any",
            area: "all",
            flags: ["IncludeGold"],
            lineage: "none",
            zones: ["AllPlay"],
          },
          keepOnePerKind: 1,
          suppressBeforeMove: 1,
        },
        {
          kind: "draw",
          amount: 1,
          adjustHandTo: 8,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
          },
        },
        {
          kind: "draw",
          amount: 1,
          adjustHandTo: 8,
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
          },
        },
      ],
    },
  ],
  rules: {
    flags: ["Unique"],
  },
  source: {
    recordId: 9249,
    torSlug: "vuelta_a_lo_primordial",
    catalogueName: "vuelta a lo primordial",
  },
} satisfies IMyloCardEntry;
