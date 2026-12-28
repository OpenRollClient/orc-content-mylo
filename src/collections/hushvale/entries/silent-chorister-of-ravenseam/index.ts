import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "103",
  name: {
    en: "Silent Chorister of Ravenseam",
    es: "Corista silente de Costura del Cuervo",
    de: "Stumme Chorsängerin von Rabensaum",
    fr: "Choriste muette de Fil-de-Corbeau",
    zh: "鸦羽坊的无声歌者",
    jp: "烏縫町の無言の聖歌隊員",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. She sings with ten ink-stained fingers.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Canta con diez dedos manchados de tinta.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Elle chante avec dix doigts tachés d’encre.",
    zh: "裁缝把曲调缝进大衣的里子。她用沾满墨迹的十指歌唱。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。彼女はインクに染まった十本の指で歌う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: ["Fury"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 3,
          duration: "turn",
        },
      ],
    },
    {
      trigger: "block",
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
  abilityFamilies: ["modify-force", "attack-or-block", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
