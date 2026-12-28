import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "105",
  name: {
    en: "Cloud Lynx of Ravenseam",
    es: "Lince nuboso de Costura del Cuervo",
    de: "Wolkenluchs von Rabensaum",
    fr: "Lynx nébuleux de Fil-de-Corbeau",
    zh: "鸦羽坊的云猞猁",
    jp: "烏縫町の雲山猫",
  },
  flavor: {
    en: "The tailors sew tunes into coat linings. Its whiskers catch the first snow.",
    es: "Los sastres cosen melodías en los forros de los abrigos. Sus bigotes atrapan la primera nieve.",
    de: "Die Schneider nähen Melodien ins Mantelfutter. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Les tailleurs cousent des airs dans les doublures des manteaux. Ses moustaches retiennent les premiers flocons.",
    zh: "裁缝把曲调缝进大衣的里子。初雪挂在它的胡须上。",
    jp: "仕立屋は外套の裏地に旋律を縫い込む。初雪はそのひげに降り積もる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "challenger",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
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
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
    {
      trigger: "damage-to-castle",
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
  ],
  abilityFamilies: [
    "attack-or-block",
    "mill",
    "generate-resource",
    "draw",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
