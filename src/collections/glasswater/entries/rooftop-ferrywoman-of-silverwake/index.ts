import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "035",
  name: {
    en: "Rooftop Ferrywoman of Silverwake",
    es: "Barquera de los tejados de Surcoplata",
    de: "Dachfährfrau von Silberwasser",
    fr: "Passeuse des toits de Sillage-d’Argent",
    zh: "银波湾的屋脊渡娘",
    jp: "銀波の入江の屋根伝いの渡し守",
  },
  flavor: {
    en: "Oars write silver across the dark. Chimneys serve as mooring posts.",
    es: "Los remos trazan plata en la oscuridad. Las chimeneas sirven de amarras.",
    de: "Ruder zeichnen Silber ins Dunkel. Schornsteine dienen als Poller.",
    fr: "Les rames tracent des traits d’argent dans le noir. Les cheminées servent de bornes d’amarrage.",
    zh: "船桨在夜色里划出银痕。烟囱成了系船桩。",
    jp: "櫂が闇に銀の筋を引く。煙突に舟をつなぐ。",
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
  cost: 1,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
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
