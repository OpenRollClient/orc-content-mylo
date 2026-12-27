import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "076",
  name: {
    en: "Montu",
    es: "Montu",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Montu entra en juego, puedes tomar un Oro de la reserva oponente y ponerlo en su Zona de Oro Pagado.",
  flavorText:
    "El dios de la guerra tiene claro su destino, ha llegado a disfrutar de su dolorosa misión. Mientras el olor de la sangre, el sabor del metal y el dolor de los moribundos sigan inundando los rincones del mundo. Los poderes de Montu seguirán brillando en lo alto, como un cruel sol.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Reserve"],
            kindFlags: ["Gold"],
          },
          fromZones: ["Reserve"],
          toZone: "paid",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1824,
    torSlug: "montu",
    catalogueName: "montu",
  },
} satisfies IMyloCardEntry;
