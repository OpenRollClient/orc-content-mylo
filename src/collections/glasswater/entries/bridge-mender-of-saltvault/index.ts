import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "106",
  name: {
    en: "Bridge Mender of Saltvault",
    es: "Reparador de puentes de Bóvedasal",
    de: "Brückenbauer von Salzgewölbe",
    fr: "Raccommodeur de ponts de Voûte-Saline",
    zh: "盐窖的修桥匠",
    jp: "塩の蔵の橋直し",
  },
  flavor: {
    en: "Names bloom in salt on the walls. Even a single plank can reunite families.",
    es: "Brotan nombres de sal en los muros. Basta un tablón para reunir a una familia.",
    de: "An den Wänden blühen Namen aus Salz. Ein Brett kann Familien wieder vereinen.",
    fr: "Des noms de sel fleurissent sur les murs. Une planche suffit parfois à réunir une famille.",
    zh: "盐花在墙上结成一个个名字。一块木板也能让家人团聚。",
    jp: "壁に塩が浮き、人の名を描く。板一枚で家族が再会することもある。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "faerie",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
