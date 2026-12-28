import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Bark Stitcher of Plumhollow",
    es: "Costurera de cortezas de Ciruelabaja",
    de: "Rindennäherin von Pflaumengrund",
    fr: "Couturière des écorces de Valprune",
    zh: "梅谷的缝树师",
    jp: "梅の谷の樹皮の縫い手",
  },
  flavor: {
    en: "A single plum tree shades the market. A silk seam marks each healed split.",
    es: "Un solo ciruelo da sombra al mercado. Una costura de seda señala cada grieta cerrada.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Eine Seidennaht zeichnet jeden verheilten Riss nach.",
    fr: "Un seul prunier ombrage le marché. Un fil de soie marque chaque fente refermée.",
    zh: "一株梅树为整座集市遮阴。每道愈合的裂口都留着一线蚕丝。",
    jp: "一本の梅の木が市場をすっぽり覆う。塞がった裂け目には絹の縫い目が残る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 3,
  rarity: "royal",
  kind: "ally",
  cost: 5,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "draw"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "faerie",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
