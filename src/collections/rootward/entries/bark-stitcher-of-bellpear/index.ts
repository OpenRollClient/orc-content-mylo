import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Bark Stitcher of Bellpear",
    es: "Costurera de cortezas de Peraclara",
    de: "Rindennäherin von Glockenbirn",
    fr: "Couturière des écorces de Bellepoire",
    zh: "铃梨镇的缝树师",
    jp: "鐘梨の里の樹皮の縫い手",
  },
  flavor: {
    en: "The pears chime at every step. A silk seam marks each healed split.",
    es: "Las peras repican a cada paso. Una costura de seda señala cada grieta cerrada.",
    de: "Bei jedem Schritt läuten die Birnen. Eine Seidennaht zeichnet jeden verheilten Riss nach.",
    fr: "À chaque pas, les poires tintent. Un fil de soie marque chaque fente refermée.",
    zh: "城每走一步，梨子便叮当作响。每道愈合的裂口都留着一线蚕丝。",
    jp: "都が歩くたびに梨が鳴る。塞がった裂け目には絹の縫い目が残る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
  rarity: "royal",
  kind: "ally",
  cost: 4,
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
