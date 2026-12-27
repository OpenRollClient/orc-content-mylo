import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "059",
  name: {
    en: "Lunar Steed",
    es: "Caballo Lunar",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["look-or-reveal", "discard"],
  abilityNotes: ["Look at the opposing hand and discard all Allies in it."],
  abilityTextEs:
    "Mira la mano de tu oponente y descarta todos los aliados que tenga.",
  flavorText:
    "Su brillo encendió la noche, quemando los cielos con su magia, de mundos que se esconden tras de ella, pequeño discípulo, ¿te atreverás a mirar?.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
        },
        {
          kind: "discard-cards",
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["Hand"],
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1335,
    torSlug: "caballo-lunar",
    catalogueName: "caballo lunar",
    unityArtworkId: 459,
  },
} satisfies IMyloCardEntry;
