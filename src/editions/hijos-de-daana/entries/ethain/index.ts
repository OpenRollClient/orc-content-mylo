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
  abilityFamilies: ["choose-mode-or-name", "look-or-reveal", "move-or-reorder"],
  abilityNotes: [
    "Daana Anniversary. Optional entry reorder of either Castle without giving up control.",
  ],
  abilityTextEs:
    "Cuando Ethain entra en juego puedes ver las 4 cartas superiores del Mazo Castillo oponente y devolverlas en cualquier orden. Si lo haces, todos tus Aliados pasan a la Línea de Defensa oponente por el resto del juego.",
  flavorText: "La dulce esposa de Midyir jamás tendrá paz, la curiosidad es su maldición.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      optional: 1,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            {
              label: "own-castle",
              operations: [
                {
                  kind: "look-and-reorder",
                  amount: 4,
                  fromZones: ["Castle"],
                  placement: "castle-top",
                  target: { side: "own", area: "all", flags: [], lineage: "none" },
                },
              ],
            },
            {
              label: "opposing-castle",
              operations: [
                {
                  kind: "look-and-reorder",
                  amount: 4,
                  fromZones: ["Castle"],
                  placement: "castle-top",
                  target: { side: "opposing", area: "all", flags: [], lineage: "none" },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  source: {
    recordId: 8862,
    torSlug: "ethain",
    catalogueName: "ethain",
  },
} satisfies IMyloCardEntry;
