import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "217",
  name: {
    en: "Cloud Lynx of Threadbridge",
    es: "Lince nuboso de Puente de Hilo",
    de: "Wolkenluchs von Fadenbrück",
    fr: "Lynx nébuleux de Pont-de-Fil",
    zh: "一丝桥的云猞猁",
    jp: "糸橋の雲山猫",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. Its whiskers catch the first snow.",
    es: "Las cuerdas zumban sobre un abismo de niebla. Sus bigotes atrapan la primera nieve.",
    de: "Über dem Nebelabgrund summen die Seile. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. Ses moustaches retiennent les premiers flocons.",
    zh: "绳索在万丈雾海上嗡鸣。初雪挂在它的胡须上。",
    jp: "深い霧の谷に吊り縄の唸りが響く。初雪はそのひげに降り積もる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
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
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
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
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
