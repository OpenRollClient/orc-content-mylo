import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Unrung Peal of Mirrordeep",
    es: "Repique sin campanas de Lagunahonda",
    de: "Glockenloses Geläut von Spiegelgrund",
    fr: "Carillon sans cloches de Lac-Miroir",
    zh: "镜底潭的无钟之鸣",
    jp: "鏡ヶ淵の鐘なき響き",
  },
  flavor: {
    en: "The lake still reflects the old bell tower. The empty belfry sounds the hour in dreams.",
    es: "El lago aún refleja el antiguo campanario. El campanario vacío da la hora en sueños.",
    de: "Im See spiegelt sich noch der alte Glockenturm. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "Le lac reflète encore l’ancien clocher. En rêve, le clocher vide sonne l’heure.",
    zh: "湖里还映着旧钟楼。梦里，空钟楼准时报时。",
    jp: "湖には今も昔の鐘楼が映る。夢の中で空の鐘楼が時を告げる。",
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
