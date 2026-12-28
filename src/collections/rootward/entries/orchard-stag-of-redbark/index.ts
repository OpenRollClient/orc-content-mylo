import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "083",
  name: {
    en: "Orchard Stag of Redbark",
    es: "Ciervo del huerto de Cortezaroja",
    de: "Obsthainhirsch von Rotrinde",
    fr: "Cerf du verger de Rouge-Écorce",
    zh: "赤皮村的果园雄鹿",
    jp: "赤樹の村の果樹園の牡鹿",
  },
  flavor: {
    en: "The infirmary smells of hot resin. Finches nest in its antlers.",
    es: "La enfermería huele a resina caliente. Los pinzones anidan en su cornamenta.",
    de: "Die Krankenstube duftet nach warmem Harz. Finken nisten in seinem Geweih.",
    fr: "L’infirmerie sent la résine chaude. Des pinsons nichent dans ses bois.",
    zh: "医舍里弥漫着热树脂的清香。燕雀在鹿角间筑巢。",
    jp: "療養所には温めた樹脂の香りが漂う。角の間に小鳥が巣を作る。",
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
  cost: 2,
  behavior: [
    {
      trigger: "block",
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
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
