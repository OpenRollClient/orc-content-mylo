import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "205",
  name: {
    en: "Reunion de Druidas",
    es: "Reunion de Druidas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["play-permission", "mill", "banish"],
  abilityNotes: [
    "Mill the rival per friendly Ally. A Druid enables Graveyard play with subsequent exile.",
  ],
  abilityTextEs: "Puedes buscar a Vincegeratorix en tu Mazo Castillo y ponerlo en tu Mano.",
  flavorText:
    "Todos saben que el tiempo se acaba: hermanos míos alguien ha de proteger a nuestra gente… ¡Dincegeratorix! Exclamó Averie, la asamblea ya había terminado.",
  rules: {
    flags: ["Exhume"],
    exhumeWhen: {
      kind: "controls-named-card",
      side: "own",
      nameWord: "druida",
      kindFlags: ["Ally"],
      count: 1,
    },
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [{ kind: "mill-opponent", amount: 1, dynamicAmount: "own-ally-count" }],
    },
  ],
  source: {
    recordId: 9062,
    torSlug: "reunion_de_druidas",
    catalogueName: "reunion de druidas",
  },
} satisfies IMyloCardEntry;
