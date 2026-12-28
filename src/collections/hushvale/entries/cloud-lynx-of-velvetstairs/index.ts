import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "041",
  name: {
    en: "Cloud Lynx of Velvetstairs",
    es: "Lince nuboso de Gradas de Terciopelo",
    de: "Wolkenluchs von Samtstiege",
    fr: "Lynx nébuleux de Marches de Velours",
    zh: "绒阶巷的云猞猁",
    jp: "ビロード坂の雲山猫",
  },
  flavor: {
    en: "Even the steps wear slippers here. Its whiskers catch the first snow.",
    es: "Aquí hasta los peldaños llevan pantuflas. Sus bigotes atrapan la primera nieve.",
    de: "Hier tragen selbst die Stufen Pantoffeln. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Ici, même les marches portent des chaussons. Ses moustaches retiennent les premiers flocons.",
    zh: "这里连台阶都穿着软底鞋。初雪挂在它的胡须上。",
    jp: "ここでは石段まで上履きを履く。初雪はそのひげに降り積もる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
    {
      trigger: "damage-to-castle",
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
  abilityFamilies: [
    "attack-or-block",
    "mill",
    "generate-resource",
    "draw",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
