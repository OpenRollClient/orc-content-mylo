import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "307",
  name: {
    en: "Muro de Espinas",
    es: "Muro de Espinas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 2,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que un Aliado entre en juego, su propietario debe pagar 2 Oros, si no lo hace debe devolver ese Aliado a su Mano.",
  flavorText:
    "Los espinos del desierto escuchan mi llamado, no dejarán que escapes, maldito persa. Ahora conocerás el poder de un verdadero mago.",
  behavior: [],
  deferredReason:
    "Requires a CardPlay/Enter response binding the entering Ally as target for OpponentChoice (pay 2 Gold or return it to Hand).",
  source: {
    recordId: 9294,
    torSlug: "muro_de_espinas",
    catalogueName: "muro de espinas",
  },
} satisfies IMyloCardEntry;
