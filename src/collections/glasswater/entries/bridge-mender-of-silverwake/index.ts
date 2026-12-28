import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Bridge Mender of Silverwake",
    es: "Reparador de puentes de Surcoplata",
    de: "Brückenbauer von Silberwasser",
    fr: "Raccommodeur de ponts de Sillage-d’Argent",
    zh: "银波湾的修桥匠",
    jp: "銀波の入江の橋直し",
  },
  flavor: {
    en: "Oars write silver across the dark. Even a single plank can reunite families.",
    es: "Los remos trazan plata en la oscuridad. Basta un tablón para reunir a una familia.",
    de: "Ruder zeichnen Silber ins Dunkel. Ein Brett kann Familien wieder vereinen.",
    fr: "Les rames tracent des traits d’argent dans le noir. Une planche suffit parfois à réunir une famille.",
    zh: "船桨在夜色里划出银痕。一块木板也能让家人团聚。",
    jp: "櫂が闇に銀の筋を引く。板一枚で家族が再会することもある。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
  rarity: "royal",
  kind: "ally",
  cost: 4,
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
      ],
    },
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 3,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "defender",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
