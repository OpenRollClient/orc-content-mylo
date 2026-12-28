import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "044",
  name: {
    en: "Gleam of Recall of Silverwake",
    es: "Destello del recuerdo de Surcoplata",
    de: "Erinnerungsschimmer von Silberwasser",
    fr: "Lueur du souvenir de Sillage-d’Argent",
    zh: "银波湾的忆光术",
    jp: "銀波の入江の追憶のきらめき",
  },
  flavor: {
    en: "Oars write silver across the dark. An old kitchen fills with sunlight.",
    es: "Los remos trazan plata en la oscuridad. Una cocina de antaño se llena de sol.",
    de: "Ruder zeichnen Silber ins Dunkel. Sonnenlicht flutet eine Küche aus Kindertagen.",
    fr: "Les rames tracent des traits d’argent dans le noir. Le soleil envahit une cuisine d’autrefois.",
    zh: "船桨在夜色里划出银痕。阳光洒满了记忆里的厨房。",
    jp: "櫂が闇に銀の筋を引く。懐かしい台所に日が差す。",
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
