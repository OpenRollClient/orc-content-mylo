import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Unrung Peal of Velvetstairs",
    es: "Repique sin campanas de Gradas de Terciopelo",
    de: "Glockenloses Geläut von Samtstiege",
    fr: "Carillon sans cloches de Marches de Velours",
    zh: "绒阶巷的无钟之鸣",
    jp: "ビロード坂の鐘なき響き",
  },
  flavor: {
    en: "Even the steps wear slippers here. The empty belfry sounds the hour in dreams.",
    es: "Aquí hasta los peldaños llevan pantuflas. El campanario vacío da la hora en sueños.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "Ici, même les marches portent des chaussons. En rêve, le clocher vide sonne l’heure.",
    zh: "这里连台阶都穿着软底鞋。梦里，空钟楼准时报时。",
    jp: "ここでは石段まで上履きを履く。夢の中で空の鐘楼が時を告げる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 3,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: [
    "mill",
    "draw",
    "damage-or-reflection",
    "generate-resource",
  ],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
