import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "Unrung Peal of Crookspire",
    es: "Repique sin campanas de Picotorcido",
    de: "Glockenloses Geläut von Krummspitz",
    fr: "Carillon sans cloches de Pic-Courbe",
    zh: "曲峰塔的无钟之鸣",
    jp: "曲がり峰の鐘なき響き",
  },
  flavor: {
    en: "The tower leans in to listen. The empty belfry sounds the hour in dreams.",
    es: "La torre se inclina para escuchar. El campanario vacío da la hora en sueños.",
    de: "Der Turm neigt sich, um zu lauschen. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "La tour se penche pour écouter. En rêve, le clocher vide sonne l’heure.",
    zh: "高塔侧身倾听。梦里，空钟楼准时报时。",
    jp: "塔は耳を澄ませて身を傾ける。夢の中で空の鐘楼が時を告げる。",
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
  cost: 4,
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
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 2,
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
