import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "078",
  name: {
    en: "Unrung Peal of Bronzefalls",
    es: "Repique sin campanas de Salto de Bronce",
    de: "Glockenloses Geläut von Bronzefall",
    fr: "Carillon sans cloches de Saut de Bronze",
    zh: "鸣铜瀑的无钟之鸣",
    jp: "鳴金滝の鐘なき響き",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. The empty belfry sounds the hour in dreams.",
    es: "La cascada disimula cien canciones. El campanario vacío da la hora en sueños.",
    de: "Der Wasserfall übertönt hundert Lieder. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "La cascade couvre cent chansons. En rêve, le clocher vide sonne l’heure.",
    zh: "瀑声掩住百首歌。梦里，空钟楼准时报时。",
    jp: "滝音が百の歌をかき消す。夢の中で空の鐘楼が時を告げる。",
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
          amount: 1,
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
