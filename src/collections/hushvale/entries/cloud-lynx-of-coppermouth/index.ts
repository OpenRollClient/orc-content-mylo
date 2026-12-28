import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "137",
  name: {
    en: "Cloud Lynx of Coppermouth",
    es: "Lince nuboso de Bocacobre",
    de: "Wolkenluchs von Kupferschlund",
    fr: "Lynx nébuleux de Gueule-de-Cuivre",
    zh: "赤铜窟的云猞猁",
    jp: "赤銅洞の雲山猫",
  },
  flavor: {
    en: "Miners tap their news through the rock. Its whiskers catch the first snow.",
    es: "Los mineros se pasan noticias a golpes en la roca. Sus bigotes atrapan la primera nieve.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. Ses moustaches retiennent les premiers flocons.",
    zh: "矿工敲着岩壁传消息。初雪挂在它的胡须上。",
    jp: "鉱夫は岩を叩いて便りを送る。初雪はそのひげに降り積もる。",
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
      trigger: "damage-to-castle",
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
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
