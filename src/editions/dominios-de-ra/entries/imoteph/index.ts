import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "028",
  name: {
    en: "Imoteph",
    es: "Imoteph",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "royal",
  cost: 5,
  force: 2,
  printedKeywords: ["Unique"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Imoteph entra en juego, nombra una carta. Esa carta y todas sus copias pierdan su Habilidad mientras Imoteph esté en juego. En tu Fase de Vigilia, sólo una vez por turno, puedes pagar 2 Oros para buscar un Tótem en tu Mazo Castillo o en tu Cementerio y ponerlo en tu Mano. En respuesta a que Imoteph salga del juego por una Habilidad oponente, puedes botar 3 cartas para prevenirlo. Carta Única.",
  flavorText:
    "La tierra tiene un ritmo. Si lo aprendes, lo sientes y lo respetas, tendrás pleno control sobre tu obra, tus pensamientos y tu poder.",
  behavior: [],
  deferredReason:
    "Requires a general LeavePlay response trigger preventing bounce or shuffle (not only destruction or banish) via milling 3.",
  source: {
    recordId: 1776,
    torSlug: "imoteph",
    catalogueName: "imoteph",
  },
} satisfies IMyloCardEntry;
