import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "201",
  name: {
    en: "Cloud Lynx of Thorncourt",
    es: "Lince nuboso de Patio de Zarzas",
    de: "Wolkenluchs von Dornhof",
    fr: "Lynx nébuleux de Cour-des-Ronces",
    zh: "荆棘庭的云猞猁",
    jp: "茨の庭の雲山猫",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. Its whiskers catch the first snow.",
    es: "Los jueces multan a los zorzales cada amanecer. Sus bigotes atrapan la primera nieve.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. Ses moustaches retiennent les premiers flocons.",
    zh: "每天清晨，法官都给画眉鸟开罚单。初雪挂在它的胡须上。",
    jp: "毎朝、裁判官はツグミに罰金を科す。初雪はそのひげに降り積もる。",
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
  cost: 5,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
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
  abilityFamilies: ["attack-or-block", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
