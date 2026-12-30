import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Yelmo de Legionario",
    es: "Yelmo de Legionario",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "mill", "weapon-attachment"],
  abilityNotes: [
    "Hero bearer gains two Force. Mill three at Final with at least three friendly Allies.",
  ],
  abilityTextEs:
    "Yelmo de Legionario sólo puede ser portada por un Aliado de Raza Héroe. En respuesta a que tu oponente tenga 5 o menos cartas en su Mazo Castillo, puedes desterrar Yelmo de Legionario para que tu oponente bote las cartas.",
  flavorText:
    "Roma conquistará a sus enemigos, y una sola frase se escuchará en el mundo: Ave César.",
  rules: {
    equipGate: { lineage: "hero" },
    forceModifiers: [{ condition: "bearer", amount: 2, lineage: "none" }],
  },
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      condition: { kind: "min-own-allies-in-play", count: 3 },
      operations: [{ kind: "mill-opponent", amount: 3 }],
    },
  ],
  source: {
    recordId: 8825,
    torSlug: "yelmo_de_legionario",
    catalogueName: "yelmo de legionario",
  },
} satisfies IMyloCardEntry;
