import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Twilight Sentry of Mirrordeep",
    es: "Centinela crepuscular de Lagunahonda",
    de: "Dämmerwache von Spiegelgrund",
    fr: "Sentinelle du crépuscule de Lac-Miroir",
    zh: "镜底潭的暮色哨兵",
    jp: "鏡ヶ淵の黄昏の番兵",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. Her watch begins at the first violet shadow.",
    es: "El lago aún refleja el antiguo campanario. Su guardia empieza con la primera sombra violeta.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Mit dem ersten violetten Schatten beginnt ihre Wache.",
    fr: "Le lac reflète encore l’ancien clocher. Sa garde commence à la première ombre violette.",
    zh: "湖里还映着旧钟楼。第一抹紫影出现，她便上岗。",
    jp: "湖には今も昔の鐘楼が映る。最初の紫の影が差すと、彼女の当番が始まる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: ["Fury"],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
