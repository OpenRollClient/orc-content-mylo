import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "009",
  name: {
    en: "Cloud Lynx of Crookspire",
    es: "Lince nuboso de Picotorcido",
    de: "Wolkenluchs von Krummspitz",
    fr: "Lynx nébuleux de Pic-Courbe",
    zh: "曲峰塔的云猞猁",
    jp: "曲がり峰の雲山猫",
  },
  flavor: {
    en: "The tower leans in to listen. Its whiskers catch the first snow.",
    es: "La torre se inclina para escuchar. Sus bigotes atrapan la primera nieve.",
    de: "Der Turm neigt sich, um zu lauschen. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "La tour se penche pour écouter. Ses moustaches retiennent les premiers flocons.",
    zh: "高塔侧身倾听。初雪挂在它的胡须上。",
    jp: "塔は耳を澄ませて身を傾ける。初雪はそのひげに降り積もる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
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
          restrictedKindFlags: ["Ally"],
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
      ],
    },
  ],
  abilityFamilies: ["attack-or-block", "mill", "generate-resource", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
