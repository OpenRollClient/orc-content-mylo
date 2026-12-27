import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Elven Runes Totem",
    es: "Tótem de Runas Élficas",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["temporary-control", "move-or-reorder"],
  abilityNotes: [
    "Once per turn when declaring an attack, optionally transfer an opposing Ally to your attack line.",
    "If it survives, return it to the opposing defense line at turn end.",
  ],
  abilityTextEs:
    "En respuesta a declarar tu ataque y sólo una vez por turno, puedes elegir un Aliado oponente y ponerlo en tu línea de ataque. Si no es destruido, al final del turno devuélvelo a la línea de defensa del oponente.",
  flavorText:
    "Avalon es el olvido, donde los Elfos y sus aliados descansarán ahí el mal jamás podrá tocarlos.",
  behavior: [],
  deferredReason:
    "AttackDeclaration response window opens only for the defender, and StartOfCombat cannot interactively steal an opposing Ally directly into the active player Attack line.",
  original: {
    kind: "weapon",
    printedKeywords: [],
  },
  source: {
    recordId: 1339,
    torSlug: "totem-de-runas-elficas",
    catalogueName: "totem de runas elficas",
    unityArtworkId: 464,
  },
} satisfies IMyloCardEntry;
