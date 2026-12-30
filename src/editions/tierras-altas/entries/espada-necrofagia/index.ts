import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "276",
  name: {
    en: "Espada Necrofagia",
    es: "Espada Necrofagia",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "banish"],
  abilityNotes: [
    "Two Gold. Grant one Force and optionally exile a rival Graveyard Ally on Castle damage.",
  ],
  abilityTextEs:
    "El portador de Espada Necrófaga gana 1 a la fuerza. Si el portador de Espada Necrófaga hace daño al Mazo Castillo oponente, puedes tomar un Aliado de su Cementerio y ponerlo en su Zona de Destierro.",
  flavorText:
    "Siente pequeño humano cómo la hoja del mal va cortando la carne de tus valientes hombres.",
  rules: { forceModifiers: [{ condition: "bearer", amount: 1, lineage: "none" }] },
  behavior: [
    {
      trigger: "bearer-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          optional: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9133,
    torSlug: "espada_necrofagia",
    catalogueName: "espada necrofagia",
  },
} satisfies IMyloCardEntry;
