import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "147",
  name: {
    en: "Whisper Thief of Foxwalk",
    es: "Ladrón de susurros de Senda del Zorro",
    de: "Flüsterdieb von Fuchssteg",
    fr: "Voleur de murmures de Passe-Renard",
    zh: "狐栈道的窃语贼",
    jp: "狐の渡りの囁き泥棒",
  },
  flavor: {
    en: "One loose plank betrays every footstep. He keeps the best secrets under his tongue.",
    es: "Una tabla suelta delata cada paso. Guarda los mejores secretos bajo la lengua.",
    de: "Eine lose Planke verrät jeden Schritt. Die besten Geheimnisse verwahrt er unter der Zunge.",
    fr: "Une planche mal fixée trahit chaque pas. Il garde les meilleurs secrets sous la langue.",
    zh: "一块松动的木板让每一步都无所遁形。他把最好的秘密藏在舌下。",
    jp: "緩んだ板が一歩ごとに鳴る。とびきりの秘密は舌の下に隠してある。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
