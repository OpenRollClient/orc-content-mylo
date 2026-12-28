import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "142",
  name: {
    en: "Unrung Peal of Coppermouth",
    es: "Repique sin campanas de Bocacobre",
    de: "Glockenloses Geläut von Kupferschlund",
    fr: "Carillon sans cloches de Gueule-de-Cuivre",
    zh: "赤铜窟的无钟之鸣",
    jp: "赤銅洞の鐘なき響き",
  },
  flavor: {
    en: "Miners tap their news through the rock. The empty belfry sounds the hour in dreams.",
    es: "Los mineros se pasan noticias a golpes en la roca. El campanario vacío da la hora en sueños.",
    de: "Die Bergleute klopfen Nachrichten durchs Gestein. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "Les mineurs transmettent les nouvelles en frappant la roche. En rêve, le clocher vide sonne l’heure.",
    zh: "矿工敲着岩壁传消息。梦里，空钟楼准时报时。",
    jp: "鉱夫は岩を叩いて便りを送る。夢の中で空の鐘楼が時を告げる。",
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
  cost: 3,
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
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 3,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Ally"],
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
