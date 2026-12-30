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
  cost: 2,
  force: 2,
  printedKeywords: ["Unbanishable"],
  abilityFamilies: ["protection", "modify-force"],
  abilityNotes: [
    "Helénica Aniversario #276. Cannot be banished. On declaring a block gain one Force until turn end.",
  ],
  abilityTextEs:
    "Minotauro de Creta sólo puede bloquear a Aliados de raza Héroe. Si lo hace, gana 1 a la fuerza.",
  flavorText:
    "En su laberinto espera por sus víctimas humanas, mientras un suspiro revela su amor por la madre Luna.",
  rules: { flags: ["Unbanishable"] },
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [{ kind: "increase-own-force", amount: 1, duration: "turn" }],
    },
  ],
  source: {
    recordId: 1697,
    torSlug: "minotauro-de-creta",
    catalogueName: "minotauro de creta",
  },
} satisfies IMyloCardEntry;
