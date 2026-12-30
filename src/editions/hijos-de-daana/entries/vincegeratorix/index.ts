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
  cost: 3,
  force: 4,
  printedKeywords: [],
  abilityFamilies: ["attack-or-block", "move-or-reorder"],
  abilityNotes: ["Daana Anniversary. On a rival attack, regroup a friendly attacker for defense."],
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
      unlimitedUses: 1,
      triggerFilter: { side: "opposing" },
      responseTriggers: ["attack-declaration"],
    },
  ],
  source: {
    recordId: 8886,
    torSlug: "vincegeratorix",
    catalogueName: "vincegeratorix",
  },
} satisfies IMyloCardEntry;
