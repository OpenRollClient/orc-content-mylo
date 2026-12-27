import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "185",
  name: {
    en: "Asceta del Nilo",
    es: "Asceta del Nilo",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 6,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Asceta del Nilo entra en juego, destierra un Tótem en juego.",
  flavorText:
    "Nilo de naturaleza oculta, una oscuridad a la luz del día, que riegas los prados creados por Ra para alimento de todo el ganado; que das de beber a lugares del desierto distantes del agua; es su rocío lo que cae del cielo...",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: [],
            zones: ["Support"],
            kindFlags: ["Totem"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 1933,
    torSlug: "asceta-del-nilo",
    catalogueName: "asceta del nilo",
  },
} satisfies IMyloCardEntry;
