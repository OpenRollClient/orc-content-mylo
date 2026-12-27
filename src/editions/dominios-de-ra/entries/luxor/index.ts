import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "073",
  name: {
    en: "Luxor",
    es: "Luxor",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: ["Errante"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Luxor esté en juego, tus demás Tótem no pueden ser afectados por Talismanes oponentes. Sólo puedes tener un Luxor en juego.",
  flavorText:
    "Luxor, antigua Tebas, capital de imperio egipcio. Por razones políticas y geográficas, Tebas fue cobrando poco a poco importancia durante la X dinastía, hasta transformarse en la capital de los faraones del Nuevo Imperio.",
  rules: {
    auras: [
      {
        side: "own",
        kindFlags: ["Totem"],
        excludeSelf: 1,
        protectionFlags: ["ImmuneOpposingTalismans"],
      },
    ],
    flags: ["Errante"],
  },
  behavior: [],
  source: {
    recordId: 1821,
    torSlug: "luxor",
    catalogueName: "luxor",
  },
} satisfies IMyloCardEntry;
