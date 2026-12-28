import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Ataque a Traicion",
    es: "Ataque a Traicion",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 6,
  force: null,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, todos los aliados oponentes pasan a tu control y pueden ser declarados atacantes. Si no ganas en este turno pierdes el Juego (Carta Única).",
  flavorText:
    "La espalda del rey es el mejor lugar para poner mi puñal, y tú eres el mejor para culpar por ello.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
          cardFlags: ["AttackOnEntry"],
          duration: "turn",
        },
        {
          kind: "lose-game",
          amount: 1,
          timing: "turn-end",
        },
      ],
    },
  ],
  rules: {
    flags: ["Unique", "VigilOnly"],
  },
  source: {
    recordId: 8792,
    torSlug: "ataque_a_traicion",
    catalogueName: "ataque a traicion",
  },
} satisfies IMyloCardEntry;
