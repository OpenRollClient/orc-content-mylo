import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "358",
  name: {
    en: "Meidum",
    es: "Meidum",
  },
  kind: "totem",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Puededs destruir a Meidum para subir a tu Mano una de tus cartas que va a ser destruida.",
  flavorText:
    "Si los misterios se pudiesen explicar, seguramente perderíamos nuestra alma, somos parte de ellos, las preguntas nos transforman en dioses.",
  behavior: [],
  deferredReason:
    "Requires binding the Destruction response target so specifically the card about to be destroyed is returned to Hand.",
  source: {
    recordId: 9345,
    torSlug: "meidum",
    catalogueName: "meidum",
  },
} satisfies IMyloCardEntry;
