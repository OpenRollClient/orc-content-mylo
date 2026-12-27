import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "154",
  name: {
    en: "Kek y Kauket",
    es: "Kek y Kauket",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 4,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Kek y Kauket es declarado atacante, en tu próximo turno no puede ser agrupado.",
  flavorText:
    "La noche original no estaba vacía, tenía ojos. La oscuridad respira, sí, mi pequeño hermano, nosotros somos los únicos que recuerdan esos tiempos primordiales.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          restrictionFlags: ["NoRegroup"],
          timing: "next-regroup",
        },
      ],
    },
  ],
  source: {
    recordId: 1902,
    torSlug: "kek-y-kauket",
    catalogueName: "kek y kauket",
  },
} satisfies IMyloCardEntry;
