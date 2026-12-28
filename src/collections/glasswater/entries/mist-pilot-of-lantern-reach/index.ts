import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "050",
  name: {
    en: "Mist Pilot of Lantern Reach",
    es: "Piloto de la bruma de Canalfarol",
    de: "Nebellotse von Laternenfleet",
    fr: "Pilote des brumes de Port-Lanterne",
    zh: "灯河的引雾人",
    jp: "灯籠水路の霧の水先人",
  },
  flavor: {
    en: "One lamp still burns underwater. The current sings the safest route.",
    es: "Un farol sigue encendido bajo el agua. La corriente canta la ruta más segura.",
    de: "Unter Wasser brennt noch eine Laterne. Die Strömung singt vom sichersten Weg.",
    fr: "Une lanterne brûle encore sous l’eau. Le courant chante la voie la plus sûre.",
    zh: "水下还有一盏灯亮着。水流唱出最安全的航道。",
    jp: "水底にまだ一つ灯がともる。流れが安全な航路を歌う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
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
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
