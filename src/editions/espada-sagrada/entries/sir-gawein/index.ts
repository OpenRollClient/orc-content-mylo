import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "004",
  name: {
    en: "Sir Gawain",
    es: "Sir Gawain",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["banish", "restrict-actions"],
  abilityNotes: [
    "During the Talisman war, banish Gawain to prohibit all Talisman plays until turn end.",
  ],
  abilityTextEs:
    "En guerra de Talismanes, destierra a Sir Gawein para que no se puedan jugar Talismanes hasta el final del turno.",
  flavorText:
    "Su brazo es fuerte, su boca es grande, y su espíritu es hermano del oso. De todos los caballeros es el más fuerte y el más atrevido, quizás sea por esto, también, el menos gentil.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
          restrictionFlags: ["NoTalismans"],
        },
      ],
      activationCosts: [
        {
          kind: "banish-from-zone",
          amount: 1,
          zones: ["InPlay"],
          kindFlags: ["Ally"],
          lineage: "knight",
        },
      ],
      optional: 1,
      condition: {
        kind: "during-combat",
      },
    },
  ],
  source: {
    recordId: 1280,
    torSlug: "sir-gawein",
    catalogueName: "sir gawein",
    unityArtworkId: 404,
  },
} satisfies IMyloCardEntry;
