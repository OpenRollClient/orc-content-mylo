import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "322",
  name: {
    en: "Corcel Egipcio",
    es: "Corcel Egipcio",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En tu Fase de Vigilia, puedes pagar 2 Oros para que el portador tenga la habilidad de una carta en juego que no sea Oro hasta la Fase Final.",
  flavorText:
    "De todas partes pedían estos magníficos ejemplares. Más que un animal, eran hijos del viento encarnados en la mejor criatura del mediterráneo.",
  behavior: [],
  deferredReason:
    "Requires copying the ability of any non-Gold card in play onto the Weapon bearer (CopyCard copies definitions onto source only).",
  source: {
    recordId: 9309,
    torSlug: "corcel_egipcio",
    catalogueName: "corcel egipcio",
  },
} satisfies IMyloCardEntry;
