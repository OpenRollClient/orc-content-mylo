import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "215",
  name: {
    en: "Warhorse",
    es: "Caballo de Batalla",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "look-or-reveal", "move-or-reorder"],
  abilityNotes: [
    "Only a Knight can carry this Weapon.",
    "In a turn when the bearer is not declared as an attacker, optionally look at the top 4 of your Castle and put them back in any order.",
  ],
  abilityTextEs:
    "Su portador debe ser un Caballero. En cada turno que no sea declarado atacante, puedes ver las 4 cartas superiores de tu mazo castillo, ordenarlas y devolverlas como quieras.",
  flavorText:
    "Un Corcel como este no es cualquier cosa, es más que un caballo, es un hermano.",
  behavior: [],
  deferredReason:
    "ConditionKind.SourceInDefense checks the Weapon own zone (Attached) rather than its bearer zone (Defense).",
  original: {
    kind: "totem",
    printedKeywords: [],
  },
  source: {
    recordId: 1491,
    torSlug: "caballo-de-batalla",
    catalogueName: "caballo de batalla",
    unityArtworkId: 615,
  },
} satisfies IMyloCardEntry;
