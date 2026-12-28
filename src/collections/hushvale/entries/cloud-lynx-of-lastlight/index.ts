import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "089",
  name: {
    en: "Cloud Lynx of Lastlight",
    es: "Lince nuboso de Luz Postrera",
    de: "Wolkenluchs von Spätlicht",
    fr: "Lynx nébuleux de Clairsoir",
    zh: "余照台的云猞猁",
    jp: "残照台の雲山猫",
  },
  flavor: {
    en: "The last sun lingers on a single roof. Its whiskers catch the first snow.",
    es: "El último rayo se demora en un solo tejado. Sus bigotes atrapan la primera nieve.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Ses moustaches retiennent les premiers flocons.",
    zh: "夕阳只留恋一处屋顶。初雪挂在它的胡须上。",
    jp: "夕日は一軒の屋根にだけ残る。初雪はそのひげに降り積もる。",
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
