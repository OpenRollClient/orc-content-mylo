import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "003",
  name: {
    en: "Osiris",
    es: "Osiris",
  },
  kind: "ally",
  lineage: "eternal",
  rarity: "royal",
  cost: 3,
  force: 6,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Osiris no puede ser declarado atacante. Mientras Osiris esté en juego, tu oponente no podrá descartar cartas de tu Mano.",
  flavorText:
    "Yo defenderé la luz, cuando sólo sombras ronden a la creación. Ni siquiera la muerte me detendrá, pues he descubierto el secreto de la inmortalidad.",
  behavior: [],
  deferredReason:
    "Requires a continuous NoOpponentDiscard hand-protection flag not yet in EMyloDuelRestrictionFlags.",
  source: {
    recordId: 1751,
    torSlug: "osiris",
    catalogueName: "osiris",
  },
} satisfies IMyloCardEntry;
