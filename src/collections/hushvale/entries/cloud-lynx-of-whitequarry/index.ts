import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "185",
  name: {
    en: "Cloud Lynx of Whitequarry",
    es: "Lince nuboso de Canterablanca",
    de: "Wolkenluchs von Weißbruch",
    fr: "Lynx nébuleux de Taille-Blanche",
    zh: "白石场的云猞猁",
    jp: "白石切場の雲山猫",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. Its whiskers catch the first snow.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. Sus bigotes atrapan la primera nieve.",
    de: "Im Stein steht noch das erste Musikverbot. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. Ses moustaches retiennent les premiers flocons.",
    zh: "第一道禁乐令还刻在石上。初雪挂在它的胡须上。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。初雪はそのひげに降り積もる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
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
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["attack-or-block", "mill", "generate-resource", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
