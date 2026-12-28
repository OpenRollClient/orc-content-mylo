import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "Bark Stitcher of Rosethorn",
    es: "Costurera de cortezas de Rosalzarza",
    de: "Rindennäherin von Rosendorn",
    fr: "Couturière des écorces de Roncefleur",
    zh: "蔷棘堡的缝树师",
    jp: "茨の砦の樹皮の縫い手",
  },
  flavor: {
    en: "The watchtower blooms in winter. A silk seam marks each healed split.",
    es: "La atalaya florece en invierno. Una costura de seda señala cada grieta cerrada.",
    de: "Der Wachturm blüht im Winter. Eine Seidennaht zeichnet jeden verheilten Riss nach.",
    fr: "La tour de guet fleurit en hiver. Un fil de soie marque chaque fente refermée.",
    zh: "望楼在严冬开花。每道愈合的裂口都留着一线蚕丝。",
    jp: "冬になると物見塔に花が咲く。塞がった裂け目には絹の縫い目が残る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
  printedKeywords: [],
  force: 4,
  rarity: "royal",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 3,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "priest",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
