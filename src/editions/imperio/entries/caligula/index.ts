import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Caligula",
    es: "Caligula",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 5,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El turno que Calígula entra en juego todas las cartas en juego se consideran aliados de fuerza 1 de habilidad Indestructible. Éstos deben atacar o bloquear. En la Fase Final, todas las cartas vuelven a su posición anterior.",
  flavorText:
    "Nombro a su caballo Senador, ¿un acto de locura? ¿un acto de desprecio?.",
  behavior: [],
  deferredReason:
    "Requires animating all permanents in play (including Golds, Totems, and Weapons) into Force-1 Indestructible Allies with mandatory attack/block and zone restoration at end of turn.",
  source: {
    recordId: 8803,
    torSlug: "caligula",
    catalogueName: "caligula",
  },
} satisfies IMyloCardEntry;
