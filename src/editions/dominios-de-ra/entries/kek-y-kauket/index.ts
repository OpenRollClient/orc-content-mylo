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
  behavior: [],
  deferredReason:
    "Requires a skip-next-regroup duration lasting through turn T+2 (UntilNextTurn expires at end of turn T+1 before controller next Regroup).",
  source: {
    recordId: 1902,
    torSlug: "kek-y-kauket",
    catalogueName: "kek y kauket",
  },
} satisfies IMyloCardEntry;
