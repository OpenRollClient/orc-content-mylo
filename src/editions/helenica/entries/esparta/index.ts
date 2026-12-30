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
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["uniqueness", "generate-resource", "modify-force"],
  abilityNotes: [
    "Leyendas PB 4.0. One in play per controller. Generate two Weapon Gold once per Vigil. Equipped friendly Allies gain two Force.",
  ],
  abilityTextEs: "Mientras Esparta esté en juego, tus Aliados que porten arma ganan 2 a la fuerza.",
  flavorText:
    "La sociedad espartana se basaba en el poder de la espada, si alguien no daba la talla, simplemente era eliminado.",
  rules: {
    auras: [
      { side: "own", cardNameKey: "esparta", uniqueInPlay: 1 },
      {
        side: "own",
        kindFlags: ["Ally"],
        requiresWeapon: 1,
        forceDelta: 2,
      },
    ],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      usesPerTurn: 1,
      condition: { kind: "during-vigil" },
      operations: [
        {
          kind: "generate-gold",
          amount: 2,
          goldMode: "virtual-pool",
          duration: "turn",
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  source: {
    recordId: 1583,
    torSlug: "esparta",
    catalogueName: "esparta",
  },
} satisfies IMyloCardEntry;
