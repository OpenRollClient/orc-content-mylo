import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "204",
  name: {
    en: "Halcon Sagrado",
    es: "Halcon Sagrado",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "vassal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Uno de tus Aliados es Imbloqueable y un Aliado oponente no puede ser declarado bloqueador por este turno.",
  flavorText:
    "Vuela Horus, toca el cielo y pide aliados en tu sagrada lucha contra la oscuridad del malvado Seth.",
  behavior: [],
  deferredReason:
    "Requires two distinct single targets in one play (one own Ally made Unblockable and one opposing Ally made CannotBlock).",
  source: {
    recordId: 1952,
    torSlug: "halcon-sagrado",
    catalogueName: "halcon sagrado",
  },
} satisfies IMyloCardEntry;
