import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "073",
  name: {
    en: "Cloud Lynx of Bronzefalls",
    es: "Lince nuboso de Salto de Bronce",
    de: "Wolkenluchs von Bronzefall",
    fr: "Lynx nébuleux de Saut de Bronze",
    zh: "鸣铜瀑的云猞猁",
    jp: "鳴金滝の雲山猫",
  },
  flavor: {
    en: "The waterfall covers a hundred songs. Its whiskers catch the first snow.",
    es: "La cascada disimula cien canciones. Sus bigotes atrapan la primera nieve.",
    de: "Der Wasserfall übertönt hundert Lieder. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "La cascade couvre cent chansons. Ses moustaches retiennent les premiers flocons.",
    zh: "瀑声掩住百首歌。初雪挂在它的胡须上。",
    jp: "滝音が百の歌をかき消す。初雪はそのひげに降り積もる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: ["Unblockable"],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "damage-to-castle",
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
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
