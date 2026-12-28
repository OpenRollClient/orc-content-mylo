import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "174",
  name: {
    en: "Unrung Peal of Bellrest",
    es: "Repique sin campanas de Campanadormida",
    de: "Glockenloses Geläut von Glockenruh",
    fr: "Carillon sans cloches de Cloche-Dormante",
    zh: "眠钟寺的无钟之鸣",
    jp: "眠り鐘の鐘なき響き",
  },
  flavor: {
    en: "The monks buried the clappers in spring. The empty belfry sounds the hour in dreams.",
    es: "Los monjes enterraron los badajos en primavera. El campanario vacío da la hora en sueños.",
    de: "Im Frühling begruben die Mönche die Klöppel. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "Au printemps, les moines ont enterré les battants des cloches. En rêve, le clocher vide sonne l’heure.",
    zh: "僧人们在春天埋了钟舌。梦里，空钟楼准时报时。",
    jp: "春、僧たちは鐘の舌を土に埋めた。夢の中で空の鐘楼が時を告げる。",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
