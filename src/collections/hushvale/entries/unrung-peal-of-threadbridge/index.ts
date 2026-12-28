import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "222",
  name: {
    en: "Unrung Peal of Threadbridge",
    es: "Repique sin campanas de Puente de Hilo",
    de: "Glockenloses Geläut von Fadenbrück",
    fr: "Carillon sans cloches de Pont-de-Fil",
    zh: "一丝桥的无钟之鸣",
    jp: "糸橋の鐘なき響き",
  },
  flavor: {
    en: "The ropes hum above a mile of mist. The empty belfry sounds the hour in dreams.",
    es: "Las cuerdas zumban sobre un abismo de niebla. El campanario vacío da la hora en sueños.",
    de: "Über dem Nebelabgrund summen die Seile. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "Les cordes vibrent au-dessus d’un gouffre de brume. En rêve, le clocher vide sonne l’heure.",
    zh: "绳索在万丈雾海上嗡鸣。梦里，空钟楼准时报时。",
    jp: "深い霧の谷に吊り縄の唸りが響く。夢の中で空の鐘楼が時を告げる。",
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
          amount: 2,
        },
        {
          kind: "draw",
          amount: 3,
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
