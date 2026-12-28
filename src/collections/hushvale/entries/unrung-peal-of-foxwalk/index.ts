import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "158",
  name: {
    en: "Unrung Peal of Foxwalk",
    es: "Repique sin campanas de Senda del Zorro",
    de: "Glockenloses Geläut von Fuchssteg",
    fr: "Carillon sans cloches de Passe-Renard",
    zh: "狐栈道的无钟之鸣",
    jp: "狐の渡りの鐘なき響き",
  },
  flavor: {
    en: "One loose plank betrays every footstep. The empty belfry sounds the hour in dreams.",
    es: "Una tabla suelta delata cada paso. El campanario vacío da la hora en sueños.",
    de: "Eine lose Planke verrät jeden Schritt. Im Traum schlägt der leere Glockenturm die Stunde.",
    fr: "Une planche mal fixée trahit chaque pas. En rêve, le clocher vide sonne l’heure.",
    zh: "一块松动的木板让每一步都无所遁形。梦里，空钟楼准时报时。",
    jp: "緩んだ板が一歩ごとに鳴る。夢の中で空の鐘楼が時を告げる。",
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
