import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "056",
  name: {
    en: "The Sword in the Stone",
    es: "La Espada en la Piedra",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block"],
  abilityNotes: [
    "If Arthur is absent, prohibit Knights from attacking for the next 2 turns.",
  ],
  abilityTextEs:
    "Si el Rey Arturo Pedragón no esta en juego, los Caballeros no pueden atacar en los 2 siguientes turnos.",
  flavorText:
    "Uther Pendragón a muerto, sólo su sangre podrá guiar al reino y liberar a la espada de su pétrea tumba.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "until-next-turn",
          restrictionFlags: ["NoAttack"],
          restrictionLineage: "knight",
        },
      ],
      condition: {
        kind: "controls-named-card",
        count: 1,
        side: "any",
        cardNameKey: "arthur-pendragon",
        negated: 1,
      },
    },
  ],
  source: {
    recordId: 1332,
    torSlug: "la-espada-en-la-piedra",
    catalogueName: "la espada en la piedra",
    unityArtworkId: 456,
  },
} satisfies IMyloCardEntry;
