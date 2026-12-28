import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "087",
  name: {
    en: "Silent Chorister of Lastlight",
    es: "Corista silente de Luz Postrera",
    de: "Stumme Chorsängerin von Spätlicht",
    fr: "Choriste muette de Clairsoir",
    zh: "余照台的无声歌者",
    jp: "残照台の無言の聖歌隊員",
  },
  flavor: {
    en: "The last sun lingers on a single roof. She sings with ten ink-stained fingers.",
    es: "El último rayo se demora en un solo tejado. Canta con diez dedos manchados de tinta.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Sie singt mit zehn tintenfleckigen Fingern.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Elle chante avec dix doigts tachés d’encre.",
    zh: "夕阳只留恋一处屋顶。她用沾满墨迹的十指歌唱。",
    jp: "夕日は一軒の屋根にだけ残る。彼女はインクに染まった十本の指で歌う。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "attack-or-block"],
  abilityNotes: [],
  rules: {
    combatFlags: ["CannotAttackAlone"],
  },
} satisfies IMythosOriginalEntry;
