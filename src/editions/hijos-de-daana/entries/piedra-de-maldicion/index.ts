import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "118",
  name: {
    en: "Piedra de Maldicion",
    es: "Piedra de Maldicion",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la Fase de Vigilia oponente, juega Piedra de Maldición para que tu oponente deba declarar atacante un Aliado a tu elección.",
  flavorText:
    "El poeta recita su cruel burla, esta piedra abre el corazón de la víctima y lo deja listo para tu ponzoña.",
  behavior: [],
  deferredReason:
    "Needs opponent-Vigil play window and forced-attack obligation on a chosen opposing Ally.",
  source: {
    recordId: 8975,
    torSlug: "piedra_de_maldicion",
    catalogueName: "piedra de maldicion",
  },
} satisfies IMyloCardEntry;
