import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "254",
  name: {
    en: "Baal-Zaphon",
    es: "Baal-Zaphon",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 1,
  force: 1,
  printedKeywords: ["Errante", "Indestructible", "Unbanishable"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Indestructible. Indesterrable. Sólo puedes tener un Baal-zaphon en juego. En su Fase de Vigilia, sólo una vez por turno, cada jugador puede barajar 3 cartas de su Cementerio en su Mazo Castillo.",
  flavorText:
    "El rugido de Siria se escuchó en los cielos, su gente trajo a Baal, el dios del trueno y la destrucción. Sus templos están por todo Canaan.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 3,
          select: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            zones: ["Graveyard"],
          },
          toZone: "castle",
          placement: "castle-shuffle",
          fromZones: ["Graveyard"],
          maxCount: 3,
          exactCount: 1,
        },
      ],
      activator: "any",
      condition: {
        kind: "during-vigil",
      },
      usesPerTurn: 1,
    },
  ],
  rules: {
    flags: ["Indestructible", "Unbanishable", "Errante"],
  },
  source: {
    recordId: 9241,
    torSlug: "baal_-_zaphon",
    catalogueName: "baal-zaphon",
  },
} satisfies IMyloCardEntry;
