import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "076",
  name: {
    en: "Gleam of Recall of Tideglass",
    es: "Destello del recuerdo de Mareavidrio",
    de: "Erinnerungsschimmer von Flutglas",
    fr: "Lueur du souvenir de Verremarée",
    zh: "潮镜台的忆光术",
    jp: "潮鏡台の追憶のきらめき",
  },
  flavor: {
    en: "Each tide uncovers another mirror. An old kitchen fills with sunlight.",
    es: "Cada marea descubre otro espejo. Una cocina de antaño se llena de sol.",
    de: "Jede Flut legt einen weiteren Spiegel frei. Sonnenlicht flutet eine Küche aus Kindertagen.",
    fr: "Chaque marée découvre un autre miroir. Le soleil envahit une cuisine d’autrefois.",
    zh: "每次潮来，又有一面镜子显露。阳光洒满了记忆里的厨房。",
    jp: "潮が動くたび、また一枚の鏡が現れる。懐かしい台所に日が差す。",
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
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
