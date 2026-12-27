import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Caballo de Troya",
    es: "Caballo de Troya",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Busca un Aliado en tu Mazo Castillo y ponlo en tu Línea de Defensa sin pagar su coste. Puede atacar el turno que entra en juego, pierde 2 a la fuerza y se considera imbloqueable. En la Fase Final, ese Aliado debe ser desterrado.",
  flavorText:
    "Ingenuos troyanos, vean su ciudad invadida, la astucia vale más que todas sus armas.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          fromZones: "castle",
          toZone: "defense",
          placement: "free-play-attack-on-entry",
        },
        {
          kind: "modify-turn-force",
          amount: -2,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "turn",
          binding: "selection",
        },
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          cardFlags: ["Unblockable"],
          duration: "turn",
          binding: "selection",
        },
        {
          kind: "banish",
          amount: 1,
          timing: "turn-end",
          binding: "selection",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1558,
    torSlug: "caballo-de-troya",
    catalogueName: "caballo de troya",
  },
} satisfies IMyloCardEntry;
