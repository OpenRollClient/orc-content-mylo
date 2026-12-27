import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "Hiparion",
    es: "Hiparion",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Hiparión sea declarado atacante, puedes ver la carta superior de tu Mazo Castillo: si es un Aliado, ponlo en juego sin pagar su coste; si la carta no es un Aliado, destiérrala.",
  flavorText:
    "El Titán intenta recobrar lo que fue suyo, pero los dioses cuentan con la ayuda necesaria para desterrarlo.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "top-n-branch",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          matchZone: "defense",
          matchPlacement: "free-play",
          missZone: "banished",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1548,
    torSlug: "hiparion",
    catalogueName: "hiparion",
  },
} satisfies IMyloCardEntry;
