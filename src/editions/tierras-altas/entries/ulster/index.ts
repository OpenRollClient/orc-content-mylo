import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "269",
  name: {
    en: "Ulster",
    es: "Ulster",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Ulster esté en juego, todos tus Aliados de Raza Defensor ganan 2 a la fuerza.",
  flavorText:
    "El reino más poderoso de Irlanda, en una época fueron invadidos y amenazados, pero hoy se levantan como una poderosa e imparable fuerza.",
  rules: {
    forceModifiers: [
      {
        condition: "own-lineage",
        amount: 2,
        lineage: "defender",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9126,
    torSlug: "ulster",
    catalogueName: "ulster",
  },
} satisfies IMyloCardEntry;
