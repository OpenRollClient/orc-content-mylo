import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Cuchulain",
    es: "Cuchulain",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Cuchulain sea destruido, puedes destruir uno de tus Aliados para salvarlo. Si Cuchulain hace daño al Mazo Castillo oponente, puedes robar 2 cartas.",
  flavorText:
    "Un gran héroe recorrerá los mundos en pos de una nueva aventura.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          asCost: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["ExcludeSelf"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
        {
          kind: "prevent-effect",
          amount: 0,
          preventKind: "departure",
        },
      ],
      responseTriggers: ["destruction"],
      triggerFilter: {
        side: "own",
        kindFlags: ["Ally"],
      },
      responseSelfOnly: 1,
      unlimitedUses: 1,
    },
    {
      trigger: "self-deals-castle-damage",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 8885,
    torSlug: "cuchulain",
    catalogueName: "cuchulain",
  },
} satisfies IMyloCardEntry;
