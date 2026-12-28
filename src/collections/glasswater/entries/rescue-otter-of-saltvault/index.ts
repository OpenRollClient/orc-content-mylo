import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "102",
  name: {
    en: "Rescue Otter of Saltvault",
    es: "Nutria de rescate de Bóvedasal",
    de: "Rettungsotter von Salzgewölbe",
    fr: "Loutre de sauvetage de Voûte-Saline",
    zh: "盐窖的救援水獭",
    jp: "塩の蔵の救助カワウソ",
  },
  flavor: {
    en: "Names bloom in salt on the walls. Small teeth hold the lifeline fast.",
    es: "Brotan nombres de sal en los muros. Dientes pequeños sujetan la cuerda de rescate.",
    de: "An den Wänden blühen Namen aus Salz. Kleine Zähne halten die Rettungsleine fest.",
    fr: "Des noms de sel fleurissent sur les murs. De petites dents agrippent la corde de secours.",
    zh: "盐花在墙上结成一个个名字。小小的牙齿紧咬救生绳。",
    jp: "壁に塩が浮き、人の名を描く。小さな歯が命綱を離さない。",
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
  abilityFamilies: ["mill", "draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CanBlockMultiple"],
  },
} satisfies IMythosOriginalEntry;
