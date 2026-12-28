import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "206",
  name: {
    en: "Unrung Peal of Thorncourt",
    es: "Repique sin campanas de Patio de Zarzas",
    de: "Glockenloses Geläut von Dornhof",
    fr: "Carillon sans cloches de Cour-des-Ronces",
    zh: "荆棘庭的无钟之鸣",
    jp: "茨の庭の鐘なき響き",
  },
  flavor: {
    en: "The judges fine the thrushes every dawn. The empty belfry sounds the hour in dreams.",
    es: "Los jueces multan a los zorzales cada amanecer. El campanario vacío da la hora en sueños.",
    de: "Jeden Morgen verhängen die Richter Geldstrafen gegen die Drosseln. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "Chaque matin, les juges mettent les grives à l’amende. En rêve, le clocher vide sonne l’heure.",
    zh: "每天清晨，法官都给画眉鸟开罚单。梦里，空钟楼准时报时。",
    jp: "毎朝、裁判官はツグミに罰金を科す。夢の中で空の鐘楼が時を告げる。",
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
