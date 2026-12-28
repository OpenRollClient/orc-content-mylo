import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "038",
  name: {
    en: "Rescue Otter of Silverwake",
    es: "Nutria de rescate de Surcoplata",
    de: "Rettungsotter von Silberwasser",
    fr: "Loutre de sauvetage de Sillage-d’Argent",
    zh: "银波湾的救援水獭",
    jp: "銀波の入江の救助カワウソ",
  },
  flavor: {
    en: "Oars write silver across the dark. Small teeth hold the lifeline fast.",
    es: "Los remos trazan plata en la oscuridad. Dientes pequeños sujetan la cuerda de rescate.",
    de: "Ruder zeichnen Silber ins Dunkel. Kleine Zähne halten die Rettungsleine fest.",
    fr: "Les rames tracent des traits d’argent dans le noir. De petites dents agrippent la corde de secours.",
    zh: "船桨在夜色里划出银痕。小小的牙齿紧咬救生绳。",
    jp: "櫂が闇に銀の筋を引く。小さな歯が命綱を離さない。",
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
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
