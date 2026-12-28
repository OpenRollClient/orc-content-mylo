import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "101",
  name: {
    en: "Tune Smuggler of Ravenseam",
    es: "Contrabandista de melodías de Costura del Cuervo",
    de: "Melodienschmuggler von Rabensaum",
    fr: "Contrebandier de mélodies de Fil-de-Corbeau",
    zh: "鸦羽坊的贩曲客",
    jp: "烏縫町の旋律の密売人",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. He slips a waltz past the gates in a cough.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Esconde un vals en una tos para cruzar la puerta.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Mit einem Husten schmuggelt er einen Walzer durchs Tor.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Il cache une valse dans une quinte de toux pour franchir la porte.",
    zh: "裁缝把曲调缝进大衣的里子。他咳嗽一声，把一支圆舞曲夹带进城。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。咳にワルツを忍ばせて門をくぐる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "knight",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 1,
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
  abilityFamilies: ["draw", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
