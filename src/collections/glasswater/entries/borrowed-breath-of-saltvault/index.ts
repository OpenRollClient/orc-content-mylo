import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "107",
  name: {
    en: "Borrowed Breath of Saltvault",
    es: "Aliento prestado de Bóvedasal",
    de: "Geborgter Atem von Salzgewölbe",
    fr: "Souffle emprunté de Voûte-Saline",
    zh: "盐窖的借息术",
    jp: "塩の蔵の借りた息",
  },
  flavor: {
    en: "Names bloom in salt on the walls. Two hearts share one breath.",
    es: "Brotan nombres de sal en los muros. Dos corazones comparten un aliento.",
    de: "An den Wänden blühen Namen aus Salz. Zwei Herzen teilen einen Atemzug.",
    fr: "Des noms de sel fleurissent sur les murs. Deux cœurs partagent un souffle.",
    zh: "盐花在墙上结成一个个名字。两颗心共用一口气。",
    jp: "壁に塩が浮き、人の名を描く。二つの心臓が一息を分け合う。",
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
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
