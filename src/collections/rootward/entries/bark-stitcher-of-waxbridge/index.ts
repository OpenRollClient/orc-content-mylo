import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "074",
  name: {
    en: "Bark Stitcher of Waxbridge",
    es: "Costurera de cortezas de Puentecera",
    de: "Rindennäherin von Wachsbrück",
    fr: "Couturière des écorces de Pont-de-Cire",
    zh: "蜡桥的缝树师",
    jp: "蜜蝋橋の樹皮の縫い手",
  },
  flavor: {
    en: "The bees mend the bridge each night. A silk seam marks each healed split.",
    es: "Las abejas reparan el puente cada noche. Una costura de seda señala cada grieta cerrada.",
    de: "Nachts flicken die Bienen die Brücke. Eine Seidennaht zeichnet jeden verheilten Riss nach.",
    fr: "Chaque nuit, les abeilles réparent le pont. Un fil de soie marque chaque fente refermée.",
    zh: "每晚，蜜蜂都会修补桥面。每道愈合的裂口都留着一线蚕丝。",
    jp: "夜ごと蜜蜂が橋を繕う。塞がった裂け目には絹の縫い目が残る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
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
          amount: 3,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "modify-force"],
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
