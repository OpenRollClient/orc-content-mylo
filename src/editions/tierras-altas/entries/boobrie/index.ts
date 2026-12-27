import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "328",
  name: {
    en: "Boobrie",
    es: "Boobrie",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 2,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente declare ataque, si boobrie esta en tu cementerio, puedes pagar 2 oros para ponerlo en tu linea de Defensa sin pagar su coste y declararlo como un Aliado bloqueador. En la fase Final debe ser destruido.",
  flavorText:
    "Un hermoso ser nace de las aguas, no importa cuantos a–os tenga, volvera a levantarse cada vez que un milagro se necesite.",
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
            flags: ["SelfOnly"],
            lineage: "none",
          },
          placement: "free-play",
        },
        {
          kind: "force-block",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Attack"],
          },
          blockWithSource: 1,
        },
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
          },
          timing: "turn-end",
        },
      ],
      responseTriggers: ["attack-ready"],
      triggerFilter: {
        side: "own",
      },
      responseFrom: "graveyard",
    },
  ],
  source: {
    recordId: 9185,
    torSlug: "boobrie",
    catalogueName: "boobrie",
  },
} satisfies IMyloCardEntry;
