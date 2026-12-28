import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "224",
  name: {
    en: "Shrouded Bell of Threadbridge",
    es: "Campana velada de Puente de Hilo",
    de: "Verhüllte Glocke von Fadenbrück",
    fr: "Cloche voilée de Pont-de-Fil",
    zh: "一丝桥的覆毡钟",
    jp: "糸橋のフェルト包みの鐘",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. A hundred hands have worn the felt thin.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Cien manos han gastado el fieltro.",
    de: "Über dem Nebelabgrund summen die Seile. Hundert Hände haben den Filz dünn gerieben.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Cent mains ont usé le feutre.",
    zh: "绳索在万丈雾海上嗡鸣。百双手把毛毡摸薄了。",
    jp: "深い霧の谷に吊り縄の唸りが響く。百人の手に撫でられ、フェルトは薄くなった。",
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
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
