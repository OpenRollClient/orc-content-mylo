import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "250",
  name: {
    en: "Zazamoukh",
    es: "Zazamoukh",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que tu oponente juegue una habilidad que afecte a uno de tus Aliados, puedes dirigir esa habilidad a Zazamoukh. En tu Fase de Vigilia, si Zazamoukh está en tu Cementerio, puedes pagar 3 Oros para ponerlo en juego sin pagar su coste.",
  flavorText:
    "Si los dioses pisarán la tierra, no tendríamos que luchar. Pero ellos están lejos, Osiris me perdone, pero sólo los hombres ayudamos a los hombres. La piedad es algo del día a día.",
  behavior: [],
  deferredReason:
    "Requires a RedirectTarget operation redirecting an opposing targeted ability onto Zazamoukh.",
  source: {
    recordId: 9237,
    torSlug: "zazamoukh",
    catalogueName: "zazamoukh",
  },
} satisfies IMyloCardEntry;
