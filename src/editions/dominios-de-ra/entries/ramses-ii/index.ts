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
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Ramsés ll no puede ser declarado bloqueador. En tu Fase de Vigilia, puedes descartar una carta para que Ramsés ll sea indestructible e Indesterrable hasta tu próxima Fase de Vigilia. En respuesta a que sea bloqueado, puedes elegir que haga daño al Mazo Castillo oponente como si no hubiera sido bloqueado. Carta Única.",
  flavorText:
    "¿Quieres conocer mi poder? ¡Pues no dejaré huellas de tu nombre, tus obras, ni tus sueños! Seré el unico amo del desierto.",
  rules: {
    protectionFlags: ["CannotBlock"],
    flags: ["Unique"],
  },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          duration: "turn",
          cardFlags: ["Indestructible", "Unbanishable"],
        },
      ],
      usesPerTurn: 1,
      activationCosts: [
        {
          kind: "discard-hand",
          amount: 1,
        },
      ],
      condition: {
        kind: "during-vigil",
      },
    },
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          duration: "combat",
          cardFlags: ["Unblockable"],
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1765,
    torSlug: "ramses-ll",
    catalogueName: "ramses ll",
  },
} satisfies IMyloCardEntry;
