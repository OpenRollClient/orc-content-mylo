import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "329",
  name: {
    en: "Fenodoree",
    es: "Fenodoree",
  },
  kind: "ally",
  lineage: "challenger",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Fenodoree entra en juego, si tu oponente tiene en juego Afrodita, puedes tomarla y ponerla en tu linea de defensa. En la face final Afrodita vuelve a la Linea de Ataque oponente y Fenodoree debe ser desterrado.",
  flavorText:
    "Fue exiliado de Tier-na-oge por bailar con damas mortales. ÀquiŽn quiere la paz eterna si en este mundo hay tanta belleza?",
  behavior: [],
  deferredReason:
    "Named targeting is supported, but returning Afrodita specifically to opponent Attack Line and scheduling conditional self-banish at End of Turn are unsupported.",
  source: {
    recordId: 9186,
    torSlug: "fenodoree",
    catalogueName: "fenodoree",
  },
} satisfies IMyloCardEntry;
