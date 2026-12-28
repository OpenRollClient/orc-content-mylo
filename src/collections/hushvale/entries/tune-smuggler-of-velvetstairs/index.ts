import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "Tune Smuggler of Velvetstairs",
    es: "Contrabandista de melodías de Gradas de Terciopelo",
    de: "Melodienschmuggler von Samtstiege",
    fr: "Contrebandier de mélodies de Marches de Velours",
    zh: "绒阶巷的贩曲客",
    jp: "ビロード坂の旋律の密売人",
  },
  flavor: {
    en: "Even the steps wear slippers here. He slips a waltz past the gates in a cough.",
    es: "Aquí hasta los peldaños llevan pantuflas. Esconde un vals en una tos para cruzar la puerta.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Ici, même les marches portent des chaussons. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "这里连台阶都穿着软底鞋。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "ここでは石段まで上履きを履く。咳にワルツを忍ばせて門をくぐる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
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
