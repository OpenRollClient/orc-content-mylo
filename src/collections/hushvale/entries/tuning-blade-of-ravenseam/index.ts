import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "111",
  name: {
    en: "Tuning Blade of Ravenseam",
    es: "Hoja de diapasón de Costura del Cuervo",
    de: "Stimmgabelklinge von Rabensaum",
    fr: "Lame-diapason de Fil-de-Corbeau",
    zh: "鸦羽坊的音叉刃",
    jp: "烏縫町の音叉刀",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. The twin points sing a note apart.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Las dos puntas cantan con un tono de diferencia.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Les deux pointes chantent à un ton d’écart.",
    zh: "裁缝把曲调缝进大衣的里子。两枚刃尖的鸣声相差一个全音。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。二つの切っ先が全音違いで鳴る。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
    {
      trigger: "block",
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
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "generate-resource",
    "draw",
  ],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
