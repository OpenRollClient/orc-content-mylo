import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "309",
  name: {
    en: "Langostas",
    es: "Langostas",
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
    "Sólo se puede jugar en la Declaración de Bloqueo. Puedes tomar un Arma en juego y considerarla un Aliado bloqueador de fuerza igual a su coste, es Indestructible y en la Fase Final vuelve a su portador.",
  flavorText:
    "La plaga destroza la esperanza del campesino y arruina la riqueza de los países. El Nilo es testigo de las peores plagas.",
  behavior: [],
  deferredReason:
    "Requires a Block-phase-only play animating an equipped Weapon into an Indestructible blocking Ally with Force equal to its Gold cost.",
  source: {
    recordId: 9296,
    torSlug: "langostas",
    catalogueName: "langostas",
  },
} satisfies IMyloCardEntry;
