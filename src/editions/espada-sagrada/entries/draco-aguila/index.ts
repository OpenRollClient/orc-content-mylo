import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "169",
  name: {
    en: "Eagle Drake",
    es: "Draco Águila",
  },
  kind: "ally",
  lineage: "dragon",
  rarity: "vassal",
  cost: 1,
  copyLimit: 6,
  force: 1,
  printedKeywords: ["Unblockable"],
  original: { kind: "ally", printedKeywords: [] },
  abilityFamilies: ["attack-or-block", "mill", "damage-or-reflection"],
  abilityNotes: [
    "CRPB26-019-144 updates the original 2-Gold printing. A deck can contain six copies.",
    "Unblockable. On entry, count your Allies with this name, including this one. The opposing Castle loses that many cards.",
  ],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
          dynamicAmount: "own-same-name-count",
        },
      ],
    },
  ],
  abilityTextEs: "Draco Águila se considera imbloqueable.",
  flavorText:
    "Una inocente criatura que vive en los ríos de agua clara, cazando salmones para vivir, su poder radica en su indiferencia a todo lo humano.",
  rules: {
    flags: ["Unblockable"],
  },
  source: {
    recordId: 1445,
    torSlug: "draco-guila",
    catalogueName: "draco guila",
    unityArtworkId: 569,
  },
} satisfies IMyloCardEntry;
