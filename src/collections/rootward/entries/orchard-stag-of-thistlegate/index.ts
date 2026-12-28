import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "115",
  name: {
    en: "Orchard Stag of Thistlegate",
    es: "Ciervo del huerto de Portacardos",
    de: "Obsthainhirsch von Disteltor",
    fr: "Cerf du verger de Porte-Chardon",
    zh: "蓟门的果园雄鹿",
    jp: "薊の門の果樹園の牡鹿",
  },
  flavor: {
    en: "At dusk the gates fold like petals. Finches nest in its antlers.",
    es: "Al anochecer, las puertas se pliegan como pétalos. Los pinzones anidan en su cornamenta.",
    de: "Abends schließen sich die Tore wie Blütenblätter. Finken nisten in seinem Geweih.",
    fr: "Au crépuscule, les portes se replient comme des pétales. Des pinsons nichent dans ses bois.",
    zh: "暮色中，城门像花瓣一样合拢。燕雀在鹿角间筑巢。",
    jp: "日暮れには門が花びらのように閉じる。角の間に小鳥が巣を作る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "modify-force",
    "mill",
    "generate-resource",
    "damage-or-reflection",
  ],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
