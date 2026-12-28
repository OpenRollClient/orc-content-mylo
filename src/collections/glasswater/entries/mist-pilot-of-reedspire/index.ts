import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "018",
  name: {
    en: "Mist Pilot of Reedspire",
    es: "Piloto de la bruma de Torrejunco",
    de: "Nebellotse von Schilfturm",
    fr: "Pilote des brumes de Tour-Roseau",
    zh: "芦苇塔的引雾人",
    jp: "葦の塔の霧の水先人",
  },
  flavor: {
    en: "Herons nest above the flood line. The current sings the safest route.",
    es: "Las garzas anidan sobre la marca de la crecida. La corriente canta la ruta más segura.",
    de: "Reiher nisten über der Hochwassermarke. Die Strömung singt vom sichersten Weg.",
    fr: "Les hérons nichent au-dessus du niveau des crues. Le courant chante la voie la plus sûre.",
    zh: "苍鹭在洪痕上方筑巢。水流唱出最安全的航道。",
    jp: "水の跡より高く、サギが巣を編む。流れが安全な航路を歌う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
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
  ],
  abilityFamilies: ["generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
