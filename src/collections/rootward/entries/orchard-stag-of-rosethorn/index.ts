import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "019",
  name: {
    en: "Orchard Stag of Rosethorn",
    es: "Ciervo del huerto de Rosalzarza",
    de: "Obsthainhirsch von Rosendorn",
    fr: "Cerf du verger de Roncefleur",
    zh: "蔷棘堡的果园雄鹿",
    jp: "茨の砦の果樹園の牡鹿",
  },
  flavor: {
    en: "The watchtower blooms in winter. Finches nest in its antlers.",
    es: "La atalaya florece en invierno. Los pinzones anidan en su cornamenta.",
    de: "Der Wachturm blüht im Winter. Finken nisten in seinem Geweih.",
    fr: "La tour de guet fleurit en hiver. Des pinsons nichent dans ses bois.",
    zh: "望楼在严冬开花。燕雀在鹿角间筑巢。",
    jp: "冬になると物見塔に花が咲く。角の間に小鳥が巣を作る。",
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
  abilityFamilies: ["modify-force", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
