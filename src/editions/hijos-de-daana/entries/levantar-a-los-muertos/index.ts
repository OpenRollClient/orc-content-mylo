import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Levantar a los Muertos",
    es: "Levantar a los Muertos",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["play-permission", "attack-or-block"],
  abilityNotes: ["Only the Ally revived in response to the attack must block."],
  abilityTextEs:
    "En respuesta a la declaración de ataque oponente, puedes jugar Levantar a los Muertos para buscar en tu Cementerio un Aliado y ponerlo en tu Línea de Defensa sin pagar su coste. Este Aliado debe ser declarado bloqueador.",
  flavorText:
    "Si puedo levantar a los muertos tendré un ejército dos veces más grande que el tuyo.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "search-zone",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Graveyard"],
            kindFlags: ["Ally"],
          },
          fromZones: ["Graveyard"],
          toZone: "defense",
          placement: "free-play",
        },
        {
          kind: "grant-flags",
          binding: "selection",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Defense"],
            kindFlags: ["Ally"],
          },
          duration: "until-end-of-combat",
          combatFlags: ["MustBlock"],
        },
      ],
      condition: {
        kind: "min-zone-count",
        count: 1,
        kindFlags: ["Ally"],
        zones: ["Graveyard"],
        side: "own",
      },
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 8912,
    torSlug: "levantar_a_los_muertos",
    catalogueName: "levantar a los muertos",
  },
} satisfies IMyloCardEntry;
