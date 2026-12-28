import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Shrouded Bell of Crookspire",
    es: "Campana velada de Picotorcido",
    de: "Verhüllte Glocke von Krummspitz",
    fr: "Cloche voilée de Pic-Courbe",
    zh: "曲峰塔的覆毡钟",
    jp: "曲がり峰のフェルト包みの鐘",
  },
  flavor: {
    en: "The tower leans in to listen. A hundred hands have worn the felt thin.",
    es: "La torre se inclina para escuchar. Cien manos han gastado el fieltro.",
    de: "Der Turm neigt sich, um zu lauschen. Hundert Hände haben den Filz dünn gerieben.",
    fr: "La tour se penche pour écouter. Cent mains ont usé le feutre.",
    zh: "高塔侧身倾听。百双手把毛毡摸薄了。",
    jp: "塔は耳を澄ませて身を傾ける。百人の手に撫でられ、フェルトは薄くなった。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
