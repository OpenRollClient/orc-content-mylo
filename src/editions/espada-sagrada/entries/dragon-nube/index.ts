import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "Cloud Dragon",
    es: "Dragón Nube",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: ["choose-mode-or-name", "draw", "mill"],
  abilityNotes: [
    "On entry, optionally choose to draw 2 or mill 2 from the opposing Castle.",
  ],
  abilityTextEs:
    "Cuando Dragón Nube entra en juego, puedes elegir entre robar 2 cartas o que tu oponente bote 2.",
  flavorText:
    "El rugido dolorido de una criatura lastimada se escuchó en los cielos, entonces todos supieron que el fin estaba cerca.",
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
              label: "draw-2",
              operations: [
                {
                  kind: "draw",
                  amount: 2,
                  fromZones: "castle",
                },
              ],
            },
            {
              label: "mill-opponent-2",
              operations: [
                {
                  kind: "mill-opponent",
                  amount: 2,
                },
              ],
            },
          ],
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1302,
    torSlug: "dragon-nube",
    catalogueName: "dragon nube",
    unityArtworkId: 426,
  },
} satisfies IMyloCardEntry;
