import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "081",
  name: {
    en: "Sir Badallor",
    es: "Sir Badallor",
  },
  kind: "ally",
  lineage: "knight",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: ["weapon-attachment", "attack-or-block"],
  abilityNotes: ["While equipped with a Weapon, Badallor can block 2 Allies."],
  abilityTextEs: "Si porta un arma, puede bloquear 2 Aliados.",
  flavorText:
    "El Cruzado sin rostro oculta sus secretos en una máscara de hierro, tan sólo su halcón sabe cual es su carga y cual fue su delito.",
  behavior: [],
  deferredReason: "Raise the block limit to two only when the condition holds.",
  source: {
    recordId: 1357,
    torSlug: "sir-badallor",
    catalogueName: "sir badallor",
    unityArtworkId: 481,
  },
} satisfies IMyloCardEntry;
