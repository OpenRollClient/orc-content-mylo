import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "189",
  name: {
    en: "Nyx",
    es: "Nyx",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a un ataque, elige un Aliado de raza Héroe que no podrá atacar o bloquear en este turno.",
  flavorText:
    "La noche cae sobre el mediterráneo, el miedo invade a los mortales.",
  behavior: [
    {
      trigger: "response-play",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          protectionFlags: ["CannotAttack", "CannotBlock"],
          target: {
            side: "any",
            area: "single",
            flags: [],
            lineage: "hero",
            kindFlags: ["Ally"],
          },
          duration: "turn",
        },
      ],
      responseTriggers: ["attack-declaration"],
      triggerFilter: {
        side: "any",
      },
    },
  ],
  source: {
    recordId: 1701,
    torSlug: "nyx",
    catalogueName: "nyx",
  },
} satisfies IMyloCardEntry;
