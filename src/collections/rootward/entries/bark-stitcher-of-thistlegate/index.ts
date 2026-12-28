import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "122",
  name: {
    en: "Bark Stitcher of Thistlegate",
    es: "Costurera de cortezas de Portacardos",
    de: "Rindennäherin von Disteltor",
    fr: "Couturière des écorces de Porte-Chardon",
    zh: "蓟门的缝树师",
    jp: "薊の門の樹皮の縫い手",
  },
  flavor: {
    en: "At dusk the gates fold like petals. A silk seam marks each healed split.",
    es: "Al anochecer, las puertas se pliegan como pétalos. Una costura de seda señala cada grieta cerrada.",
    de: "Abends schließen sich die Tore wie Blütenblätter. Eine Seidennaht zeichnet jeden verheilten Riss nach.",
    fr: "Au crépuscule, les portes se replient comme des pétales. Un fil de soie marque chaque fente refermée.",
    zh: "暮色中，城门像花瓣一样合拢。每道愈合的裂口都留着一线蚕丝。",
    jp: "日暮れには門が花びらのように閉じる。塞がった裂け目には絹の縫い目が残る。",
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
