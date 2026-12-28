import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "082",
  name: {
    en: "Mist Pilot of Quiet Stairs",
    es: "Piloto de la bruma de Gradas Mudas",
    de: "Nebellotse von Stillstiege",
    fr: "Pilote des brumes de Marche-Muette",
    zh: "静阶的引雾人",
    jp: "静寂の階の霧の水先人",
  },
  flavor: {
    en: "The last step leads into the sky. The current sings the safest route.",
    es: "El último peldaño da al cielo. La corriente canta la ruta más segura.",
    de: "Die letzte Stufe führt in den Himmel. Die Strömung singt vom sichersten Weg.",
    fr: "La dernière marche débouche sur le ciel. Le courant chante la voie la plus sûre.",
    zh: "最后一级台阶通往天空。水流唱出最安全的航道。",
    jp: "最後の一段は空へ続く。流れが安全な航路を歌う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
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
