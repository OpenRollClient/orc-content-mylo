import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "060",
  name: {
    en: "Gleam of Recall of Lantern Reach",
    es: "Destello del recuerdo de Canalfarol",
    de: "Erinnerungsschimmer von Laternenfleet",
    fr: "Lueur du souvenir de Port-Lanterne",
    zh: "灯河的忆光术",
    jp: "灯籠水路の追憶のきらめき",
  },
  flavor: {
    en: "One lamp still burns underwater. An old kitchen fills with sunlight.",
    es: "Un farol sigue encendido bajo el agua. Una cocina de antaño se llena de sol.",
    de: "Unter Wasser brennt noch eine Laterne. Sonnenlicht flutet eine Küche aus Kindertagen.",
    fr: "Une lanterne brûle encore sous l’eau. Le soleil envahit une cuisine d’autrefois.",
    zh: "水下还有一盏灯亮着。阳光洒满了记忆里的厨房。",
    jp: "水底にまだ一つ灯がともる。懐かしい台所に日が差す。",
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
  cost: 1,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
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
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
