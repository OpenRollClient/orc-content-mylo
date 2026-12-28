import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "162",
  name: {
    en: "Mist Pilot of Last Mooring",
    es: "Piloto de la bruma de Puerto Postrero",
    de: "Nebellotse von Endhafen",
    fr: "Pilote des brumes de Dernière Amarre",
    zh: "终泊港的引雾人",
    jp: "果ての船着場の霧の水先人",
  },
  flavor: {
    en: "Every rope bears a family knot. The current sings the safest route.",
    es: "Cada cabo lleva el nudo de una familia. La corriente canta la ruta más segura.",
    de: "Jedes Tau trägt den Knoten einer Familie. Die Strömung singt vom sichersten Weg.",
    fr: "Chaque corde porte le nœud d’une famille. Le courant chante la voie la plus sûre.",
    zh: "每根缆绳都系着一家的绳结。水流唱出最安全的航道。",
    jp: "係留索の結び方は家ごとに違う。流れが安全な航路を歌う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 1,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
