import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "108",
  name: {
    en: "Gleam of Recall of Saltvault",
    es: "Destello del recuerdo de Bóvedasal",
    de: "Erinnerungsschimmer von Salzgewölbe",
    fr: "Lueur du souvenir de Voûte-Saline",
    zh: "盐窖的忆光术",
    jp: "塩の蔵の追憶のきらめき",
  },
  flavor: {
    en: "Names bloom in salt on the walls. An old kitchen fills with sunlight.",
    es: "Brotan nombres de sal en los muros. Una cocina de antaño se llena de sol.",
    de: "An den Wänden blühen Namen aus Salz. Sonnenlicht flutet eine Küche aus Kindertagen.",
    fr: "Des noms de sel fleurissent sur les murs. Le soleil envahit une cuisine d’autrefois.",
    zh: "盐花在墙上结成一个个名字。阳光洒满了记忆里的厨房。",
    jp: "壁に塩が浮き、人の名を描く。懐かしい台所に日が差す。",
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
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
