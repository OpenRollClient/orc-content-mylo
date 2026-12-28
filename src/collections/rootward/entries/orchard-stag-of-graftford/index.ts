import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "099",
  name: {
    en: "Orchard Stag of Graftford",
    es: "Ciervo del huerto de Vadoinjerto",
    de: "Obsthainhirsch von Pfropffurt",
    fr: "Cerf du verger de Guégreffe",
    zh: "接枝渡的果园雄鹿",
    jp: "接ぎ木の渡しの果樹園の牡鹿",
  },
  flavor: {
    en: "Old roots still remember the riverbed. Finches nest in its antlers.",
    es: "Las raíces viejas aún recuerdan el cauce. Los pinzones anidan en su cornamenta.",
    de: "Alte Wurzeln kennen noch das Flussbett. Finken nisten in seinem Geweih.",
    fr: "Les vieilles racines se souviennent encore du lit de la rivière. Des pinsons nichent dans ses bois.",
    zh: "老根还记得河床的模样。燕雀在鹿角间筑巢。",
    jp: "古い根は今も川床を覚えている。角の間に小鳥が巣を作る。",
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
          restrictedKindFlags: ["Weapon"],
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
