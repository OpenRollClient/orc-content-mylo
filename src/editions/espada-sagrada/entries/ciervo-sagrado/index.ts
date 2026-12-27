import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "177",
  name: {
    en: "Sacred Stag",
    es: "Ciervo Sagrado",
  },
  kind: "ally",
  lineage: "faerie",
  rarity: "vassal",
  cost: 2,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["modify-force"],
  abilityNotes: [
    "When the Stag attacks, give your unblockable Allies 1 Force through turn end.",
  ],
  abilityTextEs:
    "Cuando Ciervo Sagrado ataque, tus Aliados imbloqueables ganan + 1 a la fuerza hasta el final del turno.",
  flavorText:
    "En sus cuernos de cristal muchos han encontrado la muerte, antes de cazar, debes ver que serás la presa.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: 1,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["RequiresUnblockable"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1453,
    torSlug: "ciervo-sagrado",
    catalogueName: "ciervo sagrado",
    unityArtworkId: 577,
  },
} satisfies IMyloCardEntry;
