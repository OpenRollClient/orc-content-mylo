import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Beacon Stone of Silverwake",
    es: "Piedra guía de Surcoplata",
    de: "Leuchtstein von Silberwasser",
    fr: "Pierre-balise de Sillage-d’Argent",
    zh: "银波湾的引航石",
    jp: "銀波の入江の導きの石",
  },
  flavor: {
    en: "Oars write silver across the dark. Its glow pulses like a heartbeat.",
    es: "Los remos trazan plata en la oscuridad. Su luz late como un corazón.",
    de: "Ruder zeichnen Silber ins Dunkel. Sein Licht pulsiert wie ein Herz.",
    fr: "Les rames tracent des traits d’argent dans le noir. Sa lumière bat comme un cœur.",
    zh: "船桨在夜色里划出银痕。微光如心跳般明灭。",
    jp: "櫂が闇に銀の筋を引く。その光は鼓動のように脈打つ。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
