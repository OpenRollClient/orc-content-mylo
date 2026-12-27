import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "029",
  name: {
    en: "Vincegeratorix",
    es: "Vincegeratorix",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Vincegeratorix esté en juego, en respuesta a un ataque oponente, puedes agrupar un Aliado para declararlo bloqueador.",
  flavorText:
    "Reunirá a las tropas galas contra el invasor, nadie adivinará su poder, ni su fe…Así como tampoco su astucia.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
        },
      ],
      usesPerTurn: 1,
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 8886,
    torSlug: "vincegeratorix",
    catalogueName: "vincegeratorix",
  },
} satisfies IMyloCardEntry;
