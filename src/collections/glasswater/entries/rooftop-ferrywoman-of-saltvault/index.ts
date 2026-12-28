import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "099",
  name: {
    en: "Rooftop Ferrywoman of Saltvault",
    es: "Barquera de los tejados de Bóvedasal",
    de: "Dachfährfrau von Salzgewölbe",
    fr: "Passeuse des toits de Voûte-Saline",
    zh: "盐窖的屋脊渡娘",
    jp: "塩の蔵の屋根伝いの渡し守",
  },
  flavor: {
    en: "Names bloom in salt on the walls. Chimneys serve as mooring posts.",
    es: "Brotan nombres de sal en los muros. Las chimeneas sirven de amarras.",
    de: "An den Wänden blühen Namen aus Salz. Schornsteine dienen als Poller.",
    fr: "Des noms de sel fleurissent sur les murs. Les cheminées servent de bornes d’amarrage.",
    zh: "盐花在墙上结成一个个名字。烟囱成了系船桩。",
    jp: "壁に塩が浮き、人の名を描く。煙突に舟をつなぐ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 1,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
