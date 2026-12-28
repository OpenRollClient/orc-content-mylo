import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "057",
  name: {
    en: "Cloud Lynx of Rimegate",
    es: "Lince nuboso de Puerta de Escarcha",
    de: "Wolkenluchs von Reiftor",
    fr: "Lynx nébuleux de Porte-Givre",
    zh: "霜关的云猞猁",
    jp: "霜ヶ関の雲山猫",
  },
  flavor: {
    en: "Frost seals the pass before sundown. Its whiskers catch the first snow.",
    es: "La escarcha sella el paso antes del ocaso. Sus bigotes atrapan la primera nieve.",
    de: "Noch vor Sonnenuntergang versiegelt Reif den Pass. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Le givre scelle le col avant le couchant. Ses moustaches retiennent les premiers flocons.",
    zh: "天未黑，霜已封关。初雪挂在它的胡须上。",
    jp: "日暮れを待たず、霜が峠を閉ざす。初雪はそのひげに降り積もる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
    {
      trigger: "damage-to-castle",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["attack-or-block", "mill", "generate-resource", "draw"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
