import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "005",
  name: {
    en: "Ethain",
    es: "Ethain",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "royal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Ethain entra en juego puedes ver las 4 cartas superiores del Mazo Castillo oponente y devolverlas en cualquier orden. Si lo haces, todos tus Aliados pasan a la Línea de Defensa oponente por el resto del juego.",
  flavorText:
    "La dulce esposa de Midyir jamás tendrá paz, la curiosidad es su maldición.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "look-and-reorder",
          amount: 4,
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
          },
          fromZones: "castle",
          placement: "castle-top",
        },
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          forOpponent: 1,
          duration: "permanent",
          toZone: "defense",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 8862,
    torSlug: "ethain",
    catalogueName: "ethain",
  },
} satisfies IMyloCardEntry;
