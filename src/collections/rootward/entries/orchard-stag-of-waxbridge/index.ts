import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "067",
  name: {
    en: "Orchard Stag of Waxbridge",
    es: "Ciervo del huerto de Puentecera",
    de: "Obsthainhirsch von Wachsbrück",
    fr: "Cerf du verger de Pont-de-Cire",
    zh: "蜡桥的果园雄鹿",
    jp: "蜜蝋橋の果樹園の牡鹿",
  },
  flavor: {
    en: "The bees mend the bridge each night. Finches nest in its antlers.",
    es: "Las abejas reparan el puente cada noche. Los pinzones anidan en su cornamenta.",
    de: "Nachts flicken die Bienen die Brücke. Finken nisten in seinem Geweih.",
    fr: "Chaque nuit, les abeilles réparent le pont. Des pinsons nichent dans ses bois.",
    zh: "每晚，蜜蜂都会修补桥面。燕雀在鹿角间筑巢。",
    jp: "夜ごと蜜蜂が橋を繕う。角の間に小鳥が巣を作る。",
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
