import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Tumulario",
    es: "Tumulario",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Tumulario entra en juego, ambos jugadores pueden poner un Aliado de su Cementerio en su Línea de Defensa sin pagar su coste.",
  flavorText:
    "Los muertos sin paz se levantarán, buscando venganza: trayendo destrucción para aquellos que aún viven.",
  behavior: [],
  deferredReason:
    "Needs opponent-chosen SelectCards and owner-controlled FreePlay so both players independently reanimate from their own Graveyards.",
  source: {
    recordId: 8952,
    torSlug: "tumulario",
    catalogueName: "tumulario",
  },
} satisfies IMyloCardEntry;
