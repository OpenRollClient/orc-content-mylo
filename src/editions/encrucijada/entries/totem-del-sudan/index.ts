import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "314",
  name: {
    en: "Totem del Sudan",
    es: "Totem del Sudan",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase Final, si no declaraste ataque, destruye uno de tus Aliados de mayor fuerza. En tu Fase de Vigilia, puedes pagar 2 Oros para que un Aliado oponente deba ser declarado bloqueador este turno.",
  flavorText:
    "Los feroces guerreros queman incienso a su poderoso dios, nadie les asegura un descanso eterno. La virtud de la guerra y la virtud de la paz son la misma, si eres puro de alma conocerás el rostro de Dios.",
  behavior: [],
  deferredReason:
    "Requires a DidAttackThisTurn EndTurn condition and SelectCards tie-breaking for destroying one highest-Force own Ally.",
  source: {
    recordId: 9301,
    torSlug: "totem_del_sudan",
    catalogueName: "totem del sudan",
  },
} satisfies IMyloCardEntry;
