import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "157",
  name: {
    en: "Heqet",
    es: "Heqet",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "vassal",
  cost: 3,
  force: 5,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Heqet no puede ser declarado atacante. Si Heqet es declarado bloqueador, en la Fase Final debes subirlo a tu Mano.",
  flavorText:
    "Estaba asociada a la idea de la resurrección, y su símbolo, la rana, pasó a la civilización romana, siendo a menudo encontrada en lámparas de terracota.",
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          timing: "turn-end",
          target: {
            side: "own",
            area: "single",
            flags: ["SelfOnly"],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          fromZones: ["Defense", "Attack"],
          toZone: "hand",
        },
      ],
    },
  ],
  rules: {
    flags: ["BlockOnly"],
  },
  source: {
    recordId: 1905,
    torSlug: "heqet",
    catalogueName: "heqet",
  },
} satisfies IMyloCardEntry;
