import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "190",
  name: {
    en: "Abrir la Boca",
    es: "Abrir la Boca",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Juega Abrir la Boca para que un Aliado oponente en Línea de Ataque no pueda ser agrupado por el resto del juego.",
  flavorText:
    "El ritual ha comenzado, el resto es secreto, sólo Anubis y Osiris saben qué ocurrirá.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
          duration: "permanent",
          protectionFlags: ["CannotRegroup"],
        },
      ],
    },
  ],
  source: {
    recordId: 1938,
    torSlug: "abrir-la-boca",
    catalogueName: "abrir la boca",
  },
} satisfies IMyloCardEntry;
