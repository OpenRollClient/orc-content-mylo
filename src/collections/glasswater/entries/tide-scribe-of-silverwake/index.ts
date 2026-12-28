import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "Tide Scribe of Silverwake",
    es: "Escriba de mareas de Surcoplata",
    de: "Gezeitenschreiber von Silberwasser",
    fr: "Scribe des marées de Sillage-d’Argent",
    zh: "银波湾的记潮师",
    jp: "銀波の入江の潮の書記",
  },
  flavor: {
    en: "Oars write silver across the dark. The ink dries only at sea.",
    es: "Los remos trazan plata en la oscuridad. La tinta solo se seca en alta mar.",
    de: "Ruder zeichnen Silber ins Dunkel. Die Tinte trocknet nur auf See.",
    fr: "Les rames tracent des traits d’argent dans le noir. L’encre ne sèche qu’en mer.",
    zh: "船桨在夜色里划出银痕。墨迹只在海上才会干。",
    jp: "櫂が闇に銀の筋を引く。墨が乾くのは海の上だけだ。",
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
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
