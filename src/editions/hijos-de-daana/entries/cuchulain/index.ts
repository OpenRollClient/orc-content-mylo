import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Cuchulain",
    es: "Cuchulain",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Cuchulain sea destruido, puedes destruir uno de tus Aliados para salvarlo. Si Cuchulain hace daño al Mazo Castillo oponente, puedes robar 2 cartas.",
  flavorText:
    "Un gran héroe recorrerá los mundos en pos de una nueva aventura.",
  behavior: [],
  deferredReason:
    "SelfDealsCastleDamage draw is supported, but CostKind.DestroyOwn in ResponsePlay(Destruction) auto-picks without excluding Cuchulain itself.",
  source: {
    recordId: 8885,
    torSlug: "cuchulain",
    catalogueName: "cuchulain",
  },
} satisfies IMyloCardEntry;
