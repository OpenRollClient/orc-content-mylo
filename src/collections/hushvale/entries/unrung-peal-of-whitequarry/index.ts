import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "190",
  name: {
    en: "Unrung Peal of Whitequarry",
    es: "Repique sin campanas de Canterablanca",
    de: "Glockenloses Geläut von Weißbruch",
    fr: "Carillon sans cloches de Taille-Blanche",
    zh: "白石场的无钟之鸣",
    jp: "白石切場の鐘なき響き",
  },
  flavor: {
    en: "Chisel marks record the first ban on music. The empty belfry sounds the hour in dreams.",
    es: "Las marcas del cincel recuerdan la primera prohibición de la música. El campanario vacío da la hora en sueños.",
    de: "Im Stein steht noch das erste Musikverbot. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "Le premier édit contre la musique reste gravé dans la pierre. En rêve, le clocher vide sonne l’heure.",
    zh: "第一道禁乐令还刻在石上。梦里，空钟楼准时报时。",
    jp: "最初の音楽禁止令が今も岩に刻まれている。夢の中で空の鐘楼が時を告げる。",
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
