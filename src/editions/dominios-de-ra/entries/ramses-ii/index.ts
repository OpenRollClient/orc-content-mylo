import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "017",
  name: {
    en: "Ramsés II",
    es: "Ramsés II",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 4,
  force: 6,
  printedKeywords: ["Unique", "Fury"],
  abilityFamilies: [
    "uniqueness",
    "attack-or-block",
    "discard",
    "protection",
    "mill",
    "resource-cost",
    "choose-mode-or-name",
  ],
  abilityNotes: [
    "Ra #040. Immediate attack. Pay one Gold or discard for destruction and banishment protection until next turn. When blocked may mill equal to Force.",
  ],
  abilityTextEs:
    "Ramsés ll no puede ser declarado bloqueador. En tu Fase de Vigilia, puedes descartar una carta para que Ramsés ll sea indestructible e Indesterrable hasta tu próxima Fase de Vigilia. En respuesta a que sea bloqueado, puedes elegir que haga daño al Mazo Castillo oponente como si no hubiera sido bloqueado. Carta Única.",
  flavorText:
    "¿Quieres conocer mi poder? ¡Pues no dejaré huellas de tu nombre, tus obras, ni tus sueños! Seré el unico amo del desierto.",
  rules: { flags: ["Unique", "AttackOnEntry"] },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            { label: "gold", cost: { kind: "gold", amount: 1 }, operations: [] },
            {
              label: "discard",
              operations: [
                {
                  kind: "discard-cards",
                  amount: 1,
                  select: 1,
                  asCost: 1,
                  fromZones: ["Hand"],
                  target: {
                    side: "own",
                    area: "single",
                    lineage: "none",
                    flags: ["IncludeGold"],
                    zones: ["Hand"],
                    kindFlags: ["Any"],
                  },
                },
              ],
            },
          ],
        },
        {
          kind: "grant-flags",
          amount: 0,
          duration: "until-next-turn",
          cardFlags: ["Indestructible", "Unbanishable"],
        },
      ],
      unlimitedUses: 1,
      condition: { kind: "during-vigil" },
    },
    {
      trigger: "was-blocked",
      goldCost: 0,
      operations: [{ kind: "mill-opponent", amount: 1, dynamicAmount: "self-force" }],
      optional: 1,
    },
  ],
  source: {
    recordId: 1765,
    torSlug: "ramses-ll",
    catalogueName: "ramses ll",
  },
} satisfies IMyloCardEntry;
