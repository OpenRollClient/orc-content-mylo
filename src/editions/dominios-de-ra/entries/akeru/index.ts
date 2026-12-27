import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "070",
  name: {
    en: "Akeru",
    es: "Akeru",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar tu bloqueo, sólo una vez por turno, puedes pagar 2 Oros para poner una carta de Aliados de tu Cementerio en tu Línea de Defensa sin pagar su coste, ese Aliado entra en juego sin su Habilidad y en la Fase Final debe ser desterrado.",
  flavorText:
    "La tierra más allá de la tierra, después de que tu alma sea pesada, debes abrazar la vida en el reino de Osiris.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 2,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: "graveyard",
          toZone: "defense",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          placement: "free-play",
        },
        {
          kind: "suppress-abilities",
          amount: 1,
          binding: "selection",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
        {
          kind: "banish",
          amount: 1,
          binding: "selection",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          timing: "turn-end",
        },
      ],
      responseTriggers: ["block-declaration"],
      triggerFilter: {
        side: "own",
      },
      usesPerTurn: 1,
    },
  ],
  source: {
    recordId: 1818,
    torSlug: "akeru",
    catalogueName: "akeru",
  },
} satisfies IMyloCardEntry;
