import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Orchard Stag of Hazelcross",
    es: "Ciervo del huerto de Cruceavellano",
    de: "Obsthainhirsch von Haselkreuz",
    fr: "Cerf du verger de Croix-Noisette",
    zh: "榛木关的果园雄鹿",
    jp: "榛の辻の果樹園の牡鹿",
  },
  flavor: {
    en: "Two roads cross on a living branch. Finches nest in its antlers.",
    es: "Dos caminos se cruzan en una rama viva. Los pinzones anidan en su cornamenta.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Finken nisten in seinem Geweih.",
    fr: "Deux chemins se croisent sur une branche vivante. Des pinsons nichent dans ses bois.",
    zh: "两条路在活树枝上交会。燕雀在鹿角间筑巢。",
    jp: "生きた枝の上で二つの道が交わる。角の間に小鳥が巣を作る。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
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
      ],
    },
  ],
  abilityFamilies: [
    "modify-force",
    "attack-or-block",
    "mill",
    "generate-resource",
  ],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockUnblockable"],
  },
} satisfies IMythosOriginalEntry;
