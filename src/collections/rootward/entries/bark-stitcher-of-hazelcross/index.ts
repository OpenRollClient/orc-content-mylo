import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "058",
  name: {
    en: "Bark Stitcher of Hazelcross",
    es: "Costurera de cortezas de Cruceavellano",
    de: "Rindennäherin von Haselkreuz",
    fr: "Couturière des écorces de Croix-Noisette",
    zh: "榛木关的缝树师",
    jp: "榛の辻の樹皮の縫い手",
  },
  flavor: {
    en: "Two roads cross on a living branch. A silk seam marks each healed split.",
    es: "Dos caminos se cruzan en una rama viva. Una costura de seda señala cada grieta cerrada.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Eine Seidennaht zeichnet jeden verheilten Riss nach.",
    fr: "Deux chemins se croisent sur une branche vivante. Un fil de soie marque chaque fente refermée.",
    zh: "两条路在活树枝上交会。每道愈合的裂口都留着一线蚕丝。",
    jp: "生きた枝の上で二つの道が交わる。塞がった裂け目には絹の縫い目が残る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "defender",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
