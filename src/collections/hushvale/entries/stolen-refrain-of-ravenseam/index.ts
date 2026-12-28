import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "108",
  name: {
    en: "Stolen Refrain of Ravenseam",
    es: "Estribillo robado de Costura del Cuervo",
    de: "Gestohlener Kehrreim von Rabensaum",
    fr: "Refrain volé de Fil-de-Corbeau",
    zh: "鸦羽坊的失窃副歌",
    jp: "烏縫町の盗まれた旋律",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. A stranger’s lips know the missing verse.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Unos labios ajenos conocen el verso perdido.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Fremde Lippen kennen den verlorenen Vers.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Des lèvres inconnues connaissent le vers perdu.",
    zh: "裁缝把曲调缝进大衣的里子。陌生人的双唇记得那句失落的歌词。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。見知らぬ人の唇が、消えた一節を覚えている。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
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
          kind: "mill-opponent",
          amount: 6,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
