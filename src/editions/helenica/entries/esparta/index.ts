import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Esparta",
    es: "Esparta",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Esparta esté en juego, tus Aliados que porten arma ganan 2 a la fuerza.",
  flavorText:
    "La sociedad espartana se basaba en el poder de la espada, si alguien no daba la talla, simplemente era eliminado.",
  behavior: [],
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Ally"],
        requiresWeapon: 1,
        forceDelta: 2,
      },
    ],
  },
  source: {
    recordId: 1583,
    torSlug: "esparta",
    catalogueName: "esparta",
  },
} satisfies IMyloCardEntry;
