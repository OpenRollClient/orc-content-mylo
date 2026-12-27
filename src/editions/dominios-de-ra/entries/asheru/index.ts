import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Asheru",
    es: "Asheru",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Asheru entra en juego, elige un Tótem en tu Línea de Apoyo, mientras Asheru esté en tu Línea de Defensa, este Tótem no puede salir del juego.",
  flavorText:
    "Soy un demonio, hijo del desierto, hijo del destino. He hecho un juramento y protegeré este templo, no por fe o por dinero, ¡por honor!.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
          },
          duration: "while-source-in-play",
          sourceZones: ["Defense"],
          protectionFlags: ["CannotLeavePlay"],
        },
      ],
    },
  ],
  source: {
    recordId: 1779,
    torSlug: "asheru",
    catalogueName: "asheru",
  },
} satisfies IMyloCardEntry;
