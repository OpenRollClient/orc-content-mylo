import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "012",
  name: {
    en: "Tutatis",
    es: "Tutatis",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 1,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "No puedes bajar a Tutatis si no tienes más de un Aliado en juego. Si Tutatis es declarado atacante todos tus Aliados habilitados para atacar deben de hacerlo.",
  flavorText:
    "La patria tiene un Señor, nosotros lo seguimos, como se sigue a la victoria.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [],
      condition: {
        kind: "min-own-allies-in-play",
        count: 2,
      },
    },
  ],
  rules: {
    combat: {
      allMustAttack: 1,
    },
  },
  source: {
    recordId: 8869,
    torSlug: "tutatis",
    catalogueName: "tutatis",
  },
} satisfies IMyloCardEntry;
