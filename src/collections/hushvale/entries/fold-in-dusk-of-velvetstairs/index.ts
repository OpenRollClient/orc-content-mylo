import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "045",
  name: {
    en: "Fold in Dusk of Velvetstairs",
    es: "Pliegue del crepúsculo de Gradas de Terciopelo",
    de: "Falte im Zwielicht von Samtstiege",
    fr: "Pli du crépuscule de Marches de Velours",
    zh: "绒阶巷的暮色褶痕",
    jp: "ビロード坂の夕闇のひだ",
  },
  flavor: {
    en: "Even the steps wear slippers here. A crease in the sky hides a sliver of noon.",
    es: "Aquí hasta los peldaños llevan pantuflas. Un pliegue del cielo oculta una pizca de mediodía.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Eine Himmelsfalte verbirgt einen Streifen Mittag.",
    fr: "Ici, même les marches portent des chaussons. Un pli du ciel cache une parcelle de midi.",
    zh: "这里连台阶都穿着软底鞋。天幕的褶皱里藏着一线正午。",
    jp: "ここでは石段まで上履きを履く。空のひだに真昼のひとかけらが隠れている。",
  },
  source: {
    collection: "hushvale",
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
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
