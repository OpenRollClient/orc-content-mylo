import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "159",
  name: {
    en: "Aman",
    es: "Aman",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente descarte cartas de tu Mano, puedes barajar a Amán para robar dos cartas.",
  flavorText:
    "El devorador de los pecados, él es el castigo para aquellos que no han levantado su alma hacia el cielo. Sus dientes destrozarán el alma de los crueles, los traidores y los mentirosos.",
  behavior: [
    {
      trigger: "forced-discard",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          fromZones: ["Defense", "Attack"],
          placement: "castle-shuffle",
          toZone: "castle",
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
          },
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1907,
    torSlug: "aman",
    catalogueName: "aman",
  },
} satisfies IMyloCardEntry;
