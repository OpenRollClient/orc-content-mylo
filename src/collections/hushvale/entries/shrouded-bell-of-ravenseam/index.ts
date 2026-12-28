import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "112",
  name: {
    en: "Shrouded Bell of Ravenseam",
    es: "Campana velada de Costura del Cuervo",
    de: "Verhüllte Glocke von Rabensaum",
    fr: "Cloche voilée de Fil-de-Corbeau",
    zh: "鸦羽坊的覆毡钟",
    jp: "烏縫町のフェルト包みの鐘",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. A hundred hands have worn the felt thin.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Cien manos han gastado el fieltro.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Hundert Hände haben den Filz dünn gerieben.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Cent mains ont usé le feutre.",
    zh: "裁缝把曲调缝进大衣的里子。百双手把毛毡摸薄了。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。百人の手に撫でられ、フェルトは薄くなった。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 2,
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
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
