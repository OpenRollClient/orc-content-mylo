import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "038",
  name: {
    en: "Yunet",
    es: "Yunet",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Yunet entra en juego, nombra una carta, mientras Yunet esté en tu Línea de Defensa, esa carta no puede salir del juego.",
  flavorText:
    '"La que bendice", así me llaman, pero sólo hay bendición en el cielo azul y las aguas profundas. Yo soy simplemente una cierva de mi señora Isis.',
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            flags: ["IncludeGold"],
            lineage: "none",
            kindFlags: ["Any"],
            zones: ["AllPlay"],
          },
          duration: "while-source-in-play",
          sourceZones: ["Defense"],
          protectionFlags: ["CannotLeavePlay"],
        },
      ],
    },
  ],
  source: {
    recordId: 1786,
    torSlug: "yunet",
    catalogueName: "yunet",
  },
} satisfies IMyloCardEntry;
