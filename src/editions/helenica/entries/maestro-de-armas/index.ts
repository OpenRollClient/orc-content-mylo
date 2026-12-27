import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "155",
  name: {
    en: "Maestro de Armas",
    es: "Maestro de Armas",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que uno de tus Aliados que porta arma sea destruido, puedes desterrar Maestro de Armas para salvarlo.",
  flavorText:
    "El amo de todas las armas, enseña a sus soldados, pero sólo él protegerá al rey de Esparta cuando venga el enemigo.",
  behavior: [],
  deferredReason:
    "IMyloDuelCardFilterConfig has no requiresWeapon filter to restrict the Destruction response specifically to own Allies currently bearing a Weapon.",
  source: {
    recordId: 1667,
    torSlug: "maestro-de-armas",
    catalogueName: "maestro de armas",
  },
} satisfies IMyloCardEntry;
