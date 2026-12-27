import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "124",
  name: {
    en: "Ser de Arena",
    es: "Ser de Arena",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Elige un Oro de Reserva y ponlo en tu Línea de Defensa, este Oro pierde su Habilidad hasta la Fase Final y se considera un Aliado con fuerza igual al número de Oros que tengas en tu Reserva. Al finalizar tu turno si permanece en juego, `ponlo en tu Reserva de Oro.",
  flavorText:
    "Este ejercicio de Ka es muy útil, un coloso de arena que hace lo que le ordenes. ¿No es práctico? Podemos agregar, letal.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Gold"],
            zones: ["Reserve"],
          },
          duration: "turn",
        },
        {
          kind: "change-kind-or-lineage",
          amount: 1,
          newKind: "ally",
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Gold"],
            zones: ["Reserve"],
          },
          dynamicAmount: "own-zone-card-count",
          duration: "turn",
          restoreZone: 1,
          dynamicZones: ["Reserve"],
        },
      ],
    },
  ],
  source: {
    recordId: 1872,
    torSlug: "ser-de-arena",
    catalogueName: "ser de arena",
  },
} satisfies IMyloCardEntry;
