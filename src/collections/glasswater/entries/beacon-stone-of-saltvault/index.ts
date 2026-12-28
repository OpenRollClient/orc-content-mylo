import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "112",
  name: {
    en: "Beacon Stone of Saltvault",
    es: "Piedra guía de Bóvedasal",
    de: "Leuchtstein von Salzgewölbe",
    fr: "Pierre-balise de Voûte-Saline",
    zh: "盐窖的引航石",
    jp: "塩の蔵の導きの石",
  },
  flavor: {
    en: "Names bloom in salt on the walls. Its glow pulses like a heartbeat.",
    es: "Brotan nombres de sal en los muros. Su luz late como un corazón.",
    de: "An den Wänden blühen Namen aus Salz. Sein Licht pulsiert wie ein Herz.",
    fr: "Des noms de sel fleurissent sur les murs. Sa lumière bat comme un cœur.",
    zh: "盐花在墙上结成一个个名字。微光如心跳般明灭。",
    jp: "壁に塩が浮き、人の名を描く。その光は鼓動のように脈打つ。",
  },
  source: {
    collection: "glasswater",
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
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
