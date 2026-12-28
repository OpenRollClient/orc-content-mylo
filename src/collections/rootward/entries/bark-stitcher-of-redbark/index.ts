import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "090",
  name: {
    en: "Bark Stitcher of Redbark",
    es: "Costurera de cortezas de Cortezaroja",
    de: "Rindennäherin von Rotrinde",
    fr: "Couturière des écorces de Rouge-Écorce",
    zh: "赤皮村的缝树师",
    jp: "赤樹の村の樹皮の縫い手",
  },
  flavor: {
    en: "The infirmary smells of hot resin. A silk seam marks each healed split.",
    es: "La enfermería huele a resina caliente. Una costura de seda señala cada grieta cerrada.",
    de: "Die Krankenstube duftet nach warmem Harz. Eine Seidennaht zeichnet jeden verheilten Riss nach.",
    fr: "L’infirmerie sent la résine chaude. Un fil de soie marque chaque fente refermée.",
    zh: "医舍里弥漫着热树脂的清香。每道愈合的裂口都留着一线蚕丝。",
    jp: "療養所には温めた樹脂の香りが漂う。塞がった裂け目には絹の縫い目が残る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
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
          restrictedKindFlags: ["Totem"],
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
  ],
  abilityFamilies: ["generate-resource", "modify-force"],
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
