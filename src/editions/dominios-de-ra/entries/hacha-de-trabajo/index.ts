import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "210",
  name: {
    en: "Hacha de Trabajo",
    es: "Hacha de Trabajo",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "vassal",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Destierra Hacha de Trabajo para que un Aliado declarado bloqueador no reciba daño en Fase de Asignación de Daño.",
  flavorText:
    "Sí, limp¡o con ella mi granja, pero puedo defender a mi familia con el fulgor de una estrella de ser necesario.",
  behavior: [],
  deferredReason:
    "Requires activating a non-Flash Weapon during Damage Assignment to prevent combat damage to a chosen blocking Ally.",
  source: {
    recordId: 1958,
    torSlug: "hacha-de-trabajo",
    catalogueName: "hacha de trabajo",
  },
} satisfies IMyloCardEntry;
