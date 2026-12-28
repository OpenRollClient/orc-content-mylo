import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Gleam of Recall of Reedspire",
    es: "Destello del recuerdo de Torrejunco",
    de: "Erinnerungsschimmer von Schilfturm",
    fr: "Lueur du souvenir de Tour-Roseau",
    zh: "芦苇塔的忆光术",
    jp: "葦の塔の追憶のきらめき",
  },
  flavor: {
    en: "Herons nest above the flood line. An old kitchen fills with sunlight.",
    es: "Las garzas anidan sobre la marca de la crecida. Una cocina de antaño se llena de sol.",
    de: "Reiher nisten über der Hochwassermarke. Sonnenlicht flutet eine Küche aus Kindertagen.",
    fr: "Les hérons nichent au-dessus du niveau des crues. Le soleil envahit une cuisine d’autrefois.",
    zh: "苍鹭在洪痕上方筑巢。阳光洒满了记忆里的厨房。",
    jp: "水の跡より高く、サギが巣を編む。懐かしい台所に日が差す。",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 4,
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
