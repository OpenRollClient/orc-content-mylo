import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "075",
  name: {
    en: "Artemisa",
    es: "Artemisa",
  },
  kind: "ally",
  lineage: "olympian",
  rarity: "courtier",
  cost: 4,
  force: 0,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si Artemisa hace daño al Mazo Castillo oponente, puedes tomar un Aliado en juego y ponerlo en tu Línea de Defensa. Mientras permanezca en juego, ese Aliado se considera como uno de los tuyos.",
  flavorText: "Poderosa cazadora, como un ángel en llamas enciende mi alma.",
  behavior: [],
  deferredReason:
    "Trigger.SelfDealsCastleDamage fires with target=undefined and Operation.StealControl(Single) does not open a SelectCards PendingChoice when triggered without a pre-supplied target.",
  source: {
    recordId: 1587,
    torSlug: "artemisa",
    catalogueName: "artemisa",
  },
} satisfies IMyloCardEntry;
