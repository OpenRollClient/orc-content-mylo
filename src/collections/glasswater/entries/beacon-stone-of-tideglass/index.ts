import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "080",
  name: {
    en: "Beacon Stone of Tideglass",
    es: "Piedra guía de Mareavidrio",
    de: "Leuchtstein von Flutglas",
    fr: "Pierre-balise de Verremarée",
    zh: "潮镜台的引航石",
    jp: "潮鏡台の導きの石",
  },
  flavor: {
    en: "Each tide uncovers another mirror. Its glow pulses like a heartbeat.",
    es: "Cada marea descubre otro espejo. Su luz late como un corazón.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Sein Licht pulsiert wie ein Herz.",
    fr: "Chaque marée découvre un autre miroir. Sa lumière bat comme un cœur.",
    zh: "每次潮来，又有一面镜子显露。微光如心跳般明灭。",
    jp: "潮が動くたび、また一枚の鏡が現れる。その光は鼓動のように脈打つ。",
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
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
