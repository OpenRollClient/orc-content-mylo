import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "002",
  name: {
    en: "Federico Barbarroja",
    es: "Federico Barbarroja",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "royal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "No tiene límite de Armas. Si hace daño al mazo castillo oponente, puedes buscar un Aliado de su misma fuerza en tu mazo castillo y ponerlo en tu línea de defensa.",
  flavorText:
    "Del Sacro imperio Romano Germánico. Hasta las ardientes arenas del desierto, sólo su nombre ruge en el cielo.",
  behavior: [],
  deferredReason:
    "UnlimitedWeapons and SelfDealsCastleDamage are supported, but SearchZone cannot dynamically filter Castle Allies whose Force equals Federico current weapon-modified Force.",
  source: {
    recordId: 8731,
    torSlug: "federico_barbarroja",
    catalogueName: "federico barbarroja",
  },
} satisfies IMyloCardEntry;
