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
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a finalizar tu turno, si todos tus Aliados están en Línea de Defensa, puedes pagar 3 Oros para buscar un Aliado de raza Sacerdote en tu Mazo Castillo y ponerlo en tu Mano.",
  flavorText:
    "Iré cuando la tarde cante, azul,en verano, herido por el trigo, a pisar la pradera; soñador, sentiré su frescor en mis plantas y dejaré que el viento me bañe la cabeza.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 3,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          fromZones: ["Castle"],
          toZone: "hand",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "priest",
            kindFlags: ["Ally"],
          },
        },
      ],
      optional: 1,
      condition: {
        kind: "all-allies-match",
        side: "own",
        zones: ["Defense"],
        count: 0,
      },
    },
  ],
  source: {
    recordId: 1963,
    torSlug: "dones-del-nilo",
    catalogueName: "dones del nilo",
  },
} satisfies IMyloCardEntry;
