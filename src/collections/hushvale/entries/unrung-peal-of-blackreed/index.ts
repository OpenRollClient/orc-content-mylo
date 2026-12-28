import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "126",
  name: {
    en: "Unrung Peal of Blackreed",
    es: "Repique sin campanas de Junconegro",
    de: "Glockenloses Geläut von Schwarzried",
    fr: "Carillon sans cloches de Roseau-Noir",
    zh: "墨苇滩的无钟之鸣",
    jp: "黒葦原の鐘なき響き",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. The empty belfry sounds the hour in dreams.",
    es: "El viento aún toca las flautas prohibidas. El campanario vacío da la hora en sueños.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "Le vent joue encore des flûtes interdites. En rêve, le clocher vide sonne l’heure.",
    zh: "风还在吹那些被禁的笛子。梦里，空钟楼准时报时。",
    jp: "風は今も禁じられた笛を吹く。夢の中で空の鐘楼が時を告げる。",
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
