import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Tuning Blade of Velvetstairs",
    es: "Hoja de diapasón de Gradas de Terciopelo",
    de: "Stimmgabelklinge von Samtstiege",
    fr: "Lame-diapason de Marches de Velours",
    zh: "绒阶巷的音叉刃",
    jp: "ビロード坂の音叉刀",
  },
  flavor: {
    en: "Even the steps wear slippers here. The twin points sing a note apart.",
    es: "Aquí hasta los peldaños llevan pantuflas. Las dos puntas cantan con un tono de diferencia.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "Ici, même les marches portent des chaussons. Les deux pointes chantent à un ton d’écart.",
    zh: "这里连台阶都穿着软底鞋。两枚刃尖的鸣声相差一个全音。",
    jp: "ここでは石段まで上履きを履く。二つの切っ先が全音違いで鳴る。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "generate-resource",
    "draw",
  ],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
