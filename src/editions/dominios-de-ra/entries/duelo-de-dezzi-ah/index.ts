import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "127",
  name: {
    en: "Duelo de Dezzi Ah",
    es: "Duelo de Dezzi Ah",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Ambos jugadores pueden descartar una carta de su Mano a la vez. El jugador que descarte la carta con mayor coste, puede desterrar un Aliado en juego.",
  flavorText:
    "Quien maneje mejor estas espadas será quien decida el futuro del templo. Quien sea derrotado, no conocerá más que el destierro.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "discard-cards",
          amount: 1,
          compareDiscards: 1,
          acceptOperations: [
            {
              kind: "banish",
              amount: 1,
              select: 1,
              target: {
                side: "any",
                area: "single",
                flags: [],
                lineage: "none",
                kindFlags: ["Ally"],
              },
              optional: 1,
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 1875,
    torSlug: "duelo-de-dezzi-ah",
    catalogueName: "duelo de dezzi ah",
  },
} satisfies IMyloCardEntry;
