import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Orchard Stag of Bellpear",
    es: "Ciervo del huerto de Peraclara",
    de: "Obsthainhirsch von Glockenbirn",
    fr: "Cerf du verger de Bellepoire",
    zh: "铃梨镇的果园雄鹿",
    jp: "鐘梨の里の果樹園の牡鹿",
  },
  flavor: {
    en: "The pears chime at every step. Finches nest in its antlers.",
    es: "Las peras repican a cada paso. Los pinzones anidan en su cornamenta.",
    de: "Bei jedem Schritt läuten die Birnen. Finken nisten in seinem Geweih.",
    fr: "À chaque pas, les poires tintent. Des pinsons nichent dans ses bois.",
    zh: "城每走一步，梨子便叮当作响。燕雀在鹿角间筑巢。",
    jp: "都が歩くたびに梨が鳴る。角の間に小鳥が巣を作る。",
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
  cost: 1,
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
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
