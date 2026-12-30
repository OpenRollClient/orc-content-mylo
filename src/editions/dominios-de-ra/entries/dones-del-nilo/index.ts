import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "215",
  name: {
    en: "Dones del Nilo",
    es: "Dones del Nilo",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["search", "choose-mode-or-name", "look-or-reveal"],
  abilityNotes: [
    "Ra #353. On entry you may reveal and take an Ally costing up to three or a Totem costing up to four from your Castle, then shuffle.",
  ],
  abilityTextEs:
    "En respuesta a finalizar tu turno, si todos tus Aliados están en Línea de Defensa, puedes pagar 3 Oros para buscar un Aliado de raza Sacerdote en tu Mazo Castillo y ponerlo en tu Mano.",
  flavorText:
    "Iré cuando la tarde cante, azul,en verano, herido por el trigo, a pisar la pradera; soñador, sentiré su frescor en mis plantas y dejaré que el viento me bañe la cabeza.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "ally",
              operations: [
                {
                  kind: "search-zone",
                  amount: 1,
                  revealSelection: 1,
                  fromZones: ["Castle"],
                  toZone: "hand",
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: [],
                    kindFlags: ["Ally"],
                    maxCost: 3,
                  },
                },
              ],
            },
            {
              label: "totem",
              operations: [
                {
                  kind: "search-zone",
                  amount: 1,
                  revealSelection: 1,
                  fromZones: ["Castle"],
                  toZone: "hand",
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: [],
                    kindFlags: ["Totem"],
                    maxCost: 4,
                  },
                },
              ],
            },
            { label: "skip", operations: [] },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 1963,
    torSlug: "dones-del-nilo",
    catalogueName: "dones del nilo",
  },
} satisfies IMyloCardEntry;
