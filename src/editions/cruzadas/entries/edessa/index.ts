import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "044",
  name: {
    en: "Edessa",
    es: "Edessa",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 5,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tus aliados sean destruidos, vuelven a la mano. Los aliados, al ser puestos nuevamente en juego, entran sin su habilidad.",
  flavorText:
    "Cuando llegamos a Edessa, mi alma y mis pies estaban destrozados, sólo la fe mantuvo a mi corazón latiendo.",
  behavior: [],
  deferredReason:
    "Requires replacing own Allies destruction with bounce-to-hand and remembering that state across zones so replayed cards enter with abilities suppressed.",
  source: {
    recordId: 8773,
    torSlug: "edessa",
    catalogueName: "edessa",
  },
} satisfies IMyloCardEntry;
