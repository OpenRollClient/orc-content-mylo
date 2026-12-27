import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "071",
  name: {
    en: "Esparta",
    es: "Esparta",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Esparta esté en juego, tus Aliados que porten arma ganan 2 a la fuerza.",
  flavorText:
    "La sociedad espartana se basaba en el poder de la espada, si alguien no daba la talla, simplemente era eliminado.",
  behavior: [],
  deferredReason:
    "Requires a continuous OwnArmedAllies force modifier granting +2 Force to all own Allies bearing a Weapon (SelfWithWeapon applies only to source itself).",
  source: {
    recordId: 1583,
    torSlug: "esparta",
    catalogueName: "esparta",
  },
} satisfies IMyloCardEntry;
