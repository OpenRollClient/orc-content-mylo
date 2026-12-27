import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "274",
  name: {
    en: "Arabar",
    es: "Arabar",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Arabar sólo puede ser portada por un Aliado de Raza Defensor. En respuesta a que el portador de Arabar salga del juego, puedes desterrar Arabar para subirlo a tu Mano.",
  flavorText:
    "El león blanco nos dio esta espada, cuando combatamos, levantaremos un canto en su honor.",
  behavior: [],
  deferredReason:
    "Trigger.BearerLeavesPlay fires after the bearer and Arabar have already left play without binding the bearer as target or allowing BanishSelf.",
  source: {
    recordId: 9131,
    torSlug: "arabar",
    catalogueName: "arabar",
  },
} satisfies IMyloCardEntry;
