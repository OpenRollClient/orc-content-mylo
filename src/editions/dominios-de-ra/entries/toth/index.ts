import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "081",
  name: {
    en: "Toth",
    es: "Toth",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia puedes desterrar a Toth para que un Aliado de raza Eterno no pueda ser afectado por Talismanes por el resto del juego.",
  flavorText:
    "Fue el protector de Osiris y por extensión de los difuntos a los que ayudaba en su tránsito. Mandaba al tribunal donde se juzgaba el corazón de los muertos, ocupándose de la área de registrar el veredicto.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "any",
            area: "single",
            lineage: "eternal",
            flags: [],
          },
          duration: "permanent",
          protectionFlags: ["ImmuneTalismans"],
        },
      ],
      activationCosts: [
        {
          kind: "banish-self",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1829,
    torSlug: "toth",
    catalogueName: "toth",
  },
} satisfies IMyloCardEntry;
