import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "025",
  name: {
    en: "Cloud Lynx of Mirrordeep",
    es: "Lince nuboso de Lagunahonda",
    de: "Wolkenluchs von Spiegelgrund",
    fr: "Lynx nébuleux de Lac-Miroir",
    zh: "镜底潭的云猞猁",
    jp: "鏡ヶ淵の雲山猫",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. Its whiskers catch the first snow.",
    es: "El lago aún refleja el antiguo campanario. Sus bigotes atrapan la primera nieve.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Le lac reflète encore l’ancien clocher. Ses moustaches retiennent les premiers flocons.",
    zh: "湖里还映着旧钟楼。初雪挂在它的胡须上。",
    jp: "湖には今も昔の鐘楼が映る。初雪はそのひげに降り積もる。",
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
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
