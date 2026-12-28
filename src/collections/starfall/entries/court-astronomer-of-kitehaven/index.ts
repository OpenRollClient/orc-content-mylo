import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "066",
  name: {
    en: "Court Astronomer of Kitehaven",
    es: "Astrónoma de la corte de Puerto Cometa",
    de: "Hofastronomin von Drachenhafen",
    fr: "Astronome de cour de Port-aux-Cerfs-Volants",
    zh: "风筝港的宫廷天文学家",
    jp: "凧の港の宮廷天文官",
  },
  flavor: {
    en: "Silk wings crowd the mooring posts. She dates each chart a year ahead.",
    es: "Las alas de seda se agolpan en los amarres. Fecha cada mapa con un año de adelanto.",
    de: "An den Pollern drängen sich Seidenflügel. Sie datiert jede Karte ein Jahr voraus.",
    fr: "Des ailes de soie se pressent aux amarres. Elle date chaque carte un an à l’avance.",
    zh: "系船桩旁挤满了丝绸羽翼。她在每张星图上都写下明年的日期。",
    jp: "係留杭には絹の翼がひしめく。どの星図にも一年先の日付を記す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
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
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
