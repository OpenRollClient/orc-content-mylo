import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "076",
  name: {
    en: "Falling Fire of Kitehaven",
    es: "Fuego descendente de Puerto Cometa",
    de: "Fallendes Feuer von Drachenhafen",
    fr: "Pluie de feu de Port-aux-Cerfs-Volants",
    zh: "风筝港的坠火",
    jp: "凧の港の降り注ぐ火",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. The snow hisses under a copper sky.",
    es: "Las alas de seda se agolpan en los amarres. La nieve sisea bajo un cielo cobrizo.",
    de: "An den Pollern drängen sich Seidenflügel. Unter kupfernem Himmel zischt der Schnee.",
    fr: "Des ailes de soie se pressent aux amarres. La neige grésille sous un ciel cuivré.",
    zh: "系船桩旁挤满了丝绸羽翼。铜色的天空下，积雪嘶嘶作响。",
    jp: "係留杭には絹の翼がひしめく。銅色の空の下で雪が音を立てて溶ける。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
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
          kind: "mill-opponent",
          amount: 4,
        },
      ],
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
