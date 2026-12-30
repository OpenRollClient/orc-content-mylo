import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "268",
  name: {
    en: "Dalriada",
    es: "Dalriada",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["cancel-or-suppress", "change-type-or-race"],
  abilityNotes: [
    "Daana Relatos. Once per turn, suppress an Ally and remove its lineage through Final.",
  ],
  abilityTextEs: "Mientras Dalriada esté en juego, los Aliados oponentes no tienen Raza.",
  flavorText:
    "Una lágrima se derrama en el rostro de mi señora, nuestro reino ha quedado atrás ahora al sur debemos ir, buscar amigos entre nuestros antiguos enemigos.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          target: { side: "any", area: "single", flags: [], kindFlags: ["Ally"], lineage: "none" },
          duration: "turn",
        },
        {
          kind: "change-kind-or-lineage",
          amount: 1,
          target: { side: "any", area: "single", flags: [], kindFlags: ["Ally"], lineage: "none" },
          newLineage: "none",
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 9125,
    torSlug: "dalriada",
    catalogueName: "dalriada",
  },
} satisfies IMyloCardEntry;
