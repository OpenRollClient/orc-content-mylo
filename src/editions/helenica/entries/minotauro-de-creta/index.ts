import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "185",
  name: {
    en: "Minotauro de Creta",
    es: "Minotauro de Creta",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Minotauro de Creta sólo puede bloquear a Aliados de raza Héroe. Si lo hace, gana 1 a la fuerza.",
  flavorText:
    "En su laberinto espera por sus víctimas humanas, mientras un suspiro revela su amor por la madre Luna.",
  behavior: [],
  rules: {
    combat: {
      blockOnlyAgainst: {
        lineage: "hero",
      },
    },
    forceModifiers: [
      {
        condition: "self-while-blocking",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  source: {
    recordId: 1697,
    torSlug: "minotauro-de-creta",
    catalogueName: "minotauro de creta",
  },
} satisfies IMyloCardEntry;
