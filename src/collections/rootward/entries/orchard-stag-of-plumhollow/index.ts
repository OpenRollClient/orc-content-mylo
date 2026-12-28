import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "035",
  name: {
    en: "Orchard Stag of Plumhollow",
    es: "Ciervo del huerto de Ciruelabaja",
    de: "Obsthainhirsch von Pflaumengrund",
    fr: "Cerf du verger de Valprune",
    zh: "梅谷的果园雄鹿",
    jp: "梅の谷の果樹園の牡鹿",
  },
  flavor: {
    en: "A single plum tree shades the market. Finches nest in its antlers.",
    es: "Un solo ciruelo da sombra al mercado. Los pinzones anidan en su cornamenta.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Finken nisten in seinem Geweih.",
    fr: "Un seul prunier ombrage le marché. Des pinsons nichent dans ses bois.",
    zh: "一株梅树为整座集市遮阴。燕雀在鹿角间筑巢。",
    jp: "一本の梅の木が市場をすっぽり覆う。角の間に小鳥が巣を作る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "priest",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 1,
  behavior: [
    {
      trigger: "block",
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
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
