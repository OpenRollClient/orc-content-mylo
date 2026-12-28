import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "110",
  name: {
    en: "Unrung Peal of Ravenseam",
    es: "Repique sin campanas de Costura del Cuervo",
    de: "Glockenloses Geläut von Rabensaum",
    fr: "Carillon sans cloches de Fil-de-Corbeau",
    zh: "鸦羽坊的无钟之鸣",
    jp: "烏縫町の鐘なき響き",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. The empty belfry sounds the hour in dreams.",
    es: "Los sastres cosen melodías en los forros de los abrigos. El campanario vacío da la hora en sueños.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. En rêve, le clocher vide sonne l’heure.",
    zh: "裁缝把曲调缝进大衣的里子。梦里，空钟楼准时报时。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。夢の中で空の鐘楼が時を告げる。",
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
