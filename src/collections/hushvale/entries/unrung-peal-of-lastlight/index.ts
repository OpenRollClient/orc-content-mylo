import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Unrung Peal of Lastlight",
    es: "Repique sin campanas de Luz Postrera",
    de: "Glockenloses Geläut von Spätlicht",
    fr: "Carillon sans cloches de Clairsoir",
    zh: "余照台的无钟之鸣",
    jp: "残照台の鐘なき響き",
  },
  flavor: {
    en: "The last sun lingers on a single roof. The empty belfry sounds the hour in dreams.",
    es: "El último rayo se demora en un solo tejado. El campanario vacío da la hora en sueños.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "Le dernier rayon s’attarde sur un seul toit. En rêve, le clocher vide sonne l’heure.",
    zh: "夕阳只留恋一处屋顶。梦里，空钟楼准时报时。",
    jp: "夕日は一軒の屋根にだけ残る。夢の中で空の鐘楼が時を告げる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 3,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: [
    "mill",
    "draw",
    "damage-or-reflection",
    "generate-resource",
  ],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
