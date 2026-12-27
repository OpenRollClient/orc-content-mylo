import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "351",
  name: {
    en: "Cadenas Eternas",
    es: "Cadenas Eternas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Un aliado de Raza Sombra que porte algun Arma es indestructible por el resto del juego.",
  flavorText:
    "Las cadenas del mal atan mas profundamente de lo que crees, ni siquiera las espadas sagradas podran cortar sus vinculos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "shadow",
            flags: ["RequiresWeapon"],
          },
          duration: "permanent",
          cardFlags: ["Indestructible"],
        },
      ],
    },
  ],
  source: {
    recordId: 9208,
    torSlug: "cadenas_eternas",
    catalogueName: "cadenas eternas",
  },
} satisfies IMyloCardEntry;
