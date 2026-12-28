import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "083",
  name: {
    en: "Rooftop Ferrywoman of Quiet Stairs",
    es: "Barquera de los tejados de Gradas Mudas",
    de: "Dachfährfrau von Stillstiege",
    fr: "Passeuse des toits de Marche-Muette",
    zh: "静阶的屋脊渡娘",
    jp: "静寂の階の屋根伝いの渡し守",
  },
  flavor: {
    en: "The last step leads into the sky. Chimneys serve as mooring posts.",
    es: "El último peldaño da al cielo. Las chimeneas sirven de amarras.",
    de: "Die letzte Stufe führt in den Himmel. Schornsteine dienen als Poller.",
    fr: "La dernière marche débouche sur le ciel. Les cheminées servent de bornes d’amarrage.",
    zh: "最后一级台阶通往天空。烟囱成了系船桩。",
    jp: "最後の一段は空へ続く。煙突に舟をつなぐ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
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
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
