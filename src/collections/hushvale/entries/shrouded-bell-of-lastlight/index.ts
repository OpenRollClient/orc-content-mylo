import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "096",
  name: {
    en: "Shrouded Bell of Lastlight",
    es: "Campana velada de Luz Postrera",
    de: "Verhüllte Glocke von Spätlicht",
    fr: "Cloche voilée de Clairsoir",
    zh: "余照台的覆毡钟",
    jp: "残照台のフェルト包みの鐘",
  },
  flavor: {
    en: "The last sun lingers on a single roof. A hundred hands have worn the felt thin.",
    es: "El último rayo se demora en un solo tejado. Cien manos han gastado el fieltro.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Hundert Hände haben den Filz dünn gerieben.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Cent mains ont usé le feutre.",
    zh: "夕阳只留恋一处屋顶。百双手把毛毡摸薄了。",
    jp: "夕日は一軒の屋根にだけ残る。百人の手に撫でられ、フェルトは薄くなった。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
