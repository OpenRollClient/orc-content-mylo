import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "062",
  name: {
    en: "Unrung Peal of Rimegate",
    es: "Repique sin campanas de Puerta de Escarcha",
    de: "Glockenloses Geläut von Reiftor",
    fr: "Carillon sans cloches de Porte-Givre",
    zh: "霜关的无钟之鸣",
    jp: "霜ヶ関の鐘なき響き",
  },
  flavor: {
    en: "Frost seals the pass before sundown. The empty belfry sounds the hour in dreams.",
    es: "La escarcha sella el paso antes del ocaso. El campanario vacío da la hora en sueños.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "Le givre scelle le col avant le couchant. En rêve, le clocher vide sonne l’heure.",
    zh: "天未黑，霜已封关。梦里，空钟楼准时报时。",
    jp: "日暮れを待たず、霜が峠を閉ざす。夢の中で空の鐘楼が時を告げる。",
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
          restrictedKindFlags: ["Weapon"],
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
