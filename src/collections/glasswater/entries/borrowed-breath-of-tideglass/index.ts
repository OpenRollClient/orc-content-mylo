import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "075",
  name: {
    en: "Borrowed Breath of Tideglass",
    es: "Aliento prestado de Mareavidrio",
    de: "Geborgter Atem von Flutglas",
    fr: "Souffle emprunté de Verremarée",
    zh: "潮镜台的借息术",
    jp: "潮鏡台の借りた息",
  },
  flavor: {
    en: "Each tide uncovers another mirror. Two hearts share one breath.",
    es: "Cada marea descubre otro espejo. Dos corazones comparten un aliento.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Zwei Herzen teilen einen Atemzug.",
    fr: "Chaque marée découvre un autre miroir. Deux cœurs partagent un souffle.",
    zh: "每次潮来，又有一面镜子显露。两颗心共用一口气。",
    jp: "潮が動くたび、また一枚の鏡が現れる。二つの心臓が一息を分け合う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
