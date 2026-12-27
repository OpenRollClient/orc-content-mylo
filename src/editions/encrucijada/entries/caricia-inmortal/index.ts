import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "353",
  name: {
    en: "Caricia Inmortal",
    es: "Caricia Inmortal",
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
    "Sólo puedes jugar Caricia Inmortal en la Fase de Declaración de Bloqueo. Uno de tus Aliados bloqueadores no puede salir del juego hasta la Fase Final.",
  flavorText:
    "Te elijo como compañero, ahora tú debes cargar con el temple de un reino y el poder de un imperio.",
  rules: {
    flags: ["BattleOnly"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["RequiresBlocking"],
          },
          duration: "turn",
          protectionFlags: ["CannotLeavePlay"],
        },
      ],
    },
  ],
  source: {
    recordId: 9340,
    torSlug: "caricia_inmortal",
    catalogueName: "caricia inmortal",
  },
} satisfies IMyloCardEntry;
