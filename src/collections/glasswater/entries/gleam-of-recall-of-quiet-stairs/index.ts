import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "092",
  name: {
    en: "Gleam of Recall of Quiet Stairs",
    es: "Destello del recuerdo de Gradas Mudas",
    de: "Erinnerungsschimmer von Stillstiege",
    fr: "Lueur du souvenir de Marche-Muette",
    zh: "静阶的忆光术",
    jp: "静寂の階の追憶のきらめき",
  },
  flavor: {
    en: "The last step leads into the sky. An old kitchen fills with sunlight.",
    es: "El último peldaño da al cielo. Una cocina de antaño se llena de sol.",
    de: "Die letzte Stufe führt in den Himmel. Sonnenlicht flutet eine Küche aus Kindertagen.",
    fr: "La dernière marche débouche sur le ciel. Le soleil envahit une cuisine d’autrefois.",
    zh: "最后一级台阶通往天空。阳光洒满了记忆里的厨房。",
    jp: "最後の一段は空へ続く。懐かしい台所に日が差す。",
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
