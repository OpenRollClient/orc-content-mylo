import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Ship",
    es: "Barco",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "Play during your vigil.",
    "If you have Merlin in play, your Faeries are unblockable through turn end.",
  ],
  abilityTextEs:
    "Juega Barco en tu fase de vigilia, si tienes a Merlín en juego tus faeries son imbloqueables hasta el final del turno.",
  flavorText: "Merlín sonrió, luego su nave se elevó, nada es imposible.",
  rules: {
    flags: ["VigilOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "faerie",
            flags: [],
          },
          duration: "turn",
          cardFlags: ["Unblockable"],
        },
      ],
      condition: {
        kind: "controls-named-card",
        count: 1,
        side: "own",
        cardNameKey: "mago-merlin",
      },
    },
  ],
  source: {
    recordId: 1334,
    torSlug: "barco",
    catalogueName: "barco",
    unityArtworkId: 458,
  },
} satisfies IMyloCardEntry;
