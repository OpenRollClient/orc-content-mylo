import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "121",
  name: {
    en: "Cloud Lynx of Blackreed",
    es: "Lince nuboso de Junconegro",
    de: "Wolkenluchs von Schwarzried",
    fr: "Lynx nébuleux de Roseau-Noir",
    zh: "墨苇滩的云猞猁",
    jp: "黒葦原の雲山猫",
  },
  flavor: {
    en: "The wind still plays the outlawed flutes. Its whiskers catch the first snow.",
    es: "El viento aún toca las flautas prohibidas. Sus bigotes atrapan la primera nieve.",
    de: "Der Wind spielt noch immer die verbotenen Flöten. Der erste Schnee bleibt an seinen Schnurrhaaren hängen.",
    fr: "Le vent joue encore des flûtes interdites. Ses moustaches retiennent les premiers flocons.",
    zh: "风还在吹那些被禁的笛子。初雪挂在它的胡须上。",
    jp: "風は今も禁じられた笛を吹く。初雪はそのひげに降り積もる。",
  },
  source: {
    collection: "hushvale",
    origin: "mythos-original",
  },
  lineage: "shadow",
  printedKeywords: ["Unblockable"],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
  behavior: [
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
  abilityFamilies: ["draw", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["Unblockable"],
  },
} satisfies IMythosOriginalEntry;
