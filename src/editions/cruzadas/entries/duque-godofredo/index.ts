import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Duque Godofredo",
    es: "Duque Godofredo",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Duque Godofredo esté en juego, todos tus caballeros ganan + 1 a la fuerza.",
  flavorText:
    "El dragón del desierto le llamaban, el príncipe de Normandía peleará a muerte contra sus enemigos, sean cristianos, sean musulmanes.",
  rules: {
    forceModifiers: [
      {
        condition: "own-lineage",
        amount: 1,
        lineage: "knight",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 8776,
    torSlug: "duque_godofredo",
    catalogueName: "duque godofredo",
  },
} satisfies IMyloCardEntry;
