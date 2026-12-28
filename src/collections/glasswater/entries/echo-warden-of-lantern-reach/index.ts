import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "055",
  name: {
    en: "Echo Warden of Lantern Reach",
    es: "Guardiana de ecos de Canalfarol",
    de: "Echowächterin von Laternenfleet",
    fr: "Gardienne des échos de Port-Lanterne",
    zh: "灯河的守声人",
    jp: "灯籠水路のこだまの番人",
  },
  flavor: {
    en: "One lamp still burns underwater. No lost voice goes unanswered.",
    es: "Un farol sigue encendido bajo el agua. Toda voz perdida recibe respuesta.",
    de: "Unter Wasser brennt noch eine Laterne. Jede verlorene Stimme erhält Antwort.",
    fr: "Une lanterne brûle encore sous l’eau. Nulle voix perdue ne reste sans réponse.",
    zh: "水下还有一盏灯亮着。每一声迷途的呼唤都有回应。",
    jp: "水底にまだ一つ灯がともる。迷子の声には必ず返事が届く。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
