import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "043",
  name: {
    en: "Borrowed Breath of Silverwake",
    es: "Aliento prestado de Surcoplata",
    de: "Geborgter Atem von Silberwasser",
    fr: "Souffle emprunté de Sillage-d’Argent",
    zh: "银波湾的借息术",
    jp: "銀波の入江の借りた息",
  },
  flavor: {
    en: "Oars write silver across the dark. Two hearts share one breath.",
    es: "Los remos trazan plata en la oscuridad. Dos corazones comparten un aliento.",
    de: "Ruder zeichnen Silber ins Dunkel. Zwei Herzen teilen einen Atemzug.",
    fr: "Les rames tracent des traits d’argent dans le noir. Deux cœurs partagent un souffle.",
    zh: "船桨在夜色里划出银痕。两颗心共用一口气。",
    jp: "櫂が闇に銀の筋を引く。二つの心臓が一息を分け合う。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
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
