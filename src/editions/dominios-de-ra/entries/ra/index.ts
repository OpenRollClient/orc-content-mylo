import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "007",
  name: {
    en: "Ra",
    es: "Ra",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 5,
  force: 5,
  printedKeywords: ["Unique"],
  abilityFamilies: [
    "uniqueness",
    "protection",
    "mill",
    "discard",
    "resource-cost",
    "destroy",
    "choose-mode-or-name",
  ],
  abilityNotes: [
    "Ra #037. Cannot be countered. Mill five once by sacrificing another Ally or paying three. Discard to protect this Ally from destruction or banishment.",
  ],
  abilityTextEs:
    "Mientras Ra esté en juego, en tu Fase de Vigilia, sólo una vez por turno, puedes pagar 3 Oros para que tu oponente bote 5 cartas de su Mazo Castillo. En respuesta a que Ra sea destruido o desterrado, puedes descartar una carta para prevenirlo. Carta Única.",
  flavorText:
    "Paciente señor del firmamento, escucha las plegarias humanas, lejos de los otros dioses, aún más lejos de los hombres.",
  rules: { flags: ["Unique"], protectionFlags: ["CannotBeCountered"] },
  behavior: [
    {
      trigger: "activate",
      goldCost: 0,
      operations: [
        {
          kind: "choose-mode",
          amount: 1,
          modes: [
            { label: "gold", cost: { kind: "gold", amount: 3 }, operations: [] },
            {
              label: "destroy",
              operations: [
                {
                  kind: "destroy",
                  amount: 1,
                  select: 1,
                  asCost: 1,
                  target: {
                    side: "own",
                    area: "single",
                    flags: ["ExcludeSelf"],
                    lineage: "none",
                    kindFlags: ["Ally"],
                  },
                },
              ],
            },
          ],
        },
        { kind: "mill-opponent", amount: 5 },
      ],
      usesPerTurn: 1,
    },
    {
      trigger: "response-play",
      goldCost: 0,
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
        { kind: "prevent-effect", amount: 1, duration: "immediate", preventKind: "destruction" },
      ],
      unlimitedUses: 1,
      responseSelfOnly: 1,
      responseTriggers: ["destruction"],
    },
    {
      trigger: "response-play",
      goldCost: 0,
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
        { kind: "prevent-effect", amount: 1, duration: "immediate", preventKind: "banish" },
      ],
      unlimitedUses: 1,
      responseSelfOnly: 1,
      responseTriggers: ["banish"],
    },
  ],
  source: {
    recordId: 1755,
    torSlug: "ra",
    catalogueName: "ra",
  },
} satisfies IMyloCardEntry;
