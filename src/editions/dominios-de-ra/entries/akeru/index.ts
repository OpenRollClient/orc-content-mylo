import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "070",
  name: {
    en: "Akeru",
    es: "Akeru",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a declarar tu bloqueo, sólo una vez por turno, puedes pagar 2 Oros para poner una carta de Aliados de tu Cementerio en tu Línea de Defensa sin pagar su coste, ese Aliado entra en juego sin su Habilidad y en la Fase Final debe ser desterrado.",
  flavorText:
    "La tierra más allá de la tierra, después de que tu alma sea pesada, debes abrazar la vida en el reino de Osiris.",
  behavior: [],
  deferredReason:
    "Requires a block-declaration response free-playing a suppressed Graveyard Ally with scheduled banish at EndTurn.",
  source: {
    recordId: 1818,
    torSlug: "akeru",
    catalogueName: "akeru",
  },
} satisfies IMyloCardEntry;
