import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "051",
  name: {
    en: "Rooftop Ferrywoman of Lantern Reach",
    es: "Barquera de los tejados de Canalfarol",
    de: "Dachfährfrau von Laternenfleet",
    fr: "Passeuse des toits de Port-Lanterne",
    zh: "灯河的屋脊渡娘",
    jp: "灯籠水路の屋根伝いの渡し守",
  },
  flavor: {
    en: "One lamp still burns underwater. Chimneys serve as mooring posts.",
    es: "Un farol sigue encendido bajo el agua. Las chimeneas sirven de amarras.",
    de: "Unter Wasser brennt noch eine Laterne. Schornsteine dienen als Poller.",
    fr: "Une lanterne brûle encore sous l’eau. Les cheminées servent de bornes d’amarrage.",
    zh: "水下还有一盏灯亮着。烟囱成了系船桩。",
    jp: "水底にまだ一つ灯がともる。煙突に舟をつなぐ。",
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
  cost: 2,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
