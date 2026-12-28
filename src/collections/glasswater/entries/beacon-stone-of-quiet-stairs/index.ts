import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "096",
  name: {
    en: "Beacon Stone of Quiet Stairs",
    es: "Piedra guía de Gradas Mudas",
    de: "Leuchtstein von Stillstiege",
    fr: "Pierre-balise de Marche-Muette",
    zh: "静阶的引航石",
    jp: "静寂の階の導きの石",
  },
  flavor: {
    en: "The last step leads into the sky. Its glow pulses like a heartbeat.",
    es: "El último peldaño da al cielo. Su luz late como un corazón.",
    de: "Die letzte Stufe führt in den Himmel. Sein Licht pulsiert wie ein Herz.",
    fr: "La dernière marche débouche sur le ciel. Sa lumière bat comme un cœur.",
    zh: "最后一级台阶通往天空。微光如心跳般明灭。",
    jp: "最後の一段は空へ続く。その光は鼓動のように脈打つ。",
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
  cost: 3,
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
      goldCost: 2,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
