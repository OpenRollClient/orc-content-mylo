import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "347",
  name: {
    en: "Guia Espiritual",
    es: "Guia Espiritual",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Tus Aliados de raza Faraón pueden portar un Arma extra por el resto del juego.",
  flavorText:
    "Sin pensar, sin dudar, sin temor. Deja que el alma de la tierra mande tus movimientos, es la única forma de triunfar en este mundo de sombras.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "apply-aura",
          amount: 1,
          aura: {
            side: "own",
            kindFlags: ["Ally"],
            lineage: "pharaoh",
            extraWeaponSlots: 1,
          },
          duration: "permanent",
        },
      ],
    },
  ],
  source: {
    recordId: 9334,
    torSlug: "guia_espiritual",
    catalogueName: "guia espiritual",
  },
} satisfies IMyloCardEntry;
