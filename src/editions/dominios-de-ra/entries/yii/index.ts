import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "113",
  name: {
    en: "Yii",
    es: "Yii",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "courtier",
  cost: 3,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 3 Oros para que tu oponente bote 2 cartas. Si lo haces, Yii no puede ser declarada atacante.",
  flavorText:
    "La cobra tiene su ritmo, su propio Ka. No lo desprecies, o podrías terminar tu miserable vida con mucho dolor: mi veneno es ingrato, joven caballero.",
  behavior: [
    {
      trigger: "activate",
      goldCost: 3,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "grant-flags",
          amount: 0,
          duration: "turn",
          protectionFlags: ["CannotAttack"],
        },
      ],
      usesPerTurn: 1,
      condition: {
        kind: "during-vigil",
      },
    },
  ],
  source: {
    recordId: 1861,
    torSlug: "yii",
    catalogueName: "yii",
  },
} satisfies IMyloCardEntry;
