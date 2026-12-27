import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "069",
  name: {
    en: "Amarna",
    es: "Amarna",
  },
  kind: "totem",
  lineage: "none",
  rarity: "royal",
  cost: 5,
  force: null,
  printedKeywords: ["Errante"],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Amarna entra en juego, nombra un Aliado en tu Línea de Defensa. Mientras Amarna esté en juego, este Aliado no puede ser declarado atacante no puede ser afectado por Habilidades oponentes. Sólo puedes tener un Amarna en juego.",
  flavorText:
    "La tristeza recorre las vacías calles de Amarna, nadie cantará la canción de Nefertiti, sus esperanzas son parte del desierto ahora.",
  behavior: [],
  deferredReason:
    "Requires a source-bound WhileSourceInPlay link preventing a chosen own Defense Ally from attacking or being affected by opposing abilities.",
  source: {
    recordId: 1817,
    torSlug: "amarna",
    catalogueName: "amarna",
  },
} satisfies IMyloCardEntry;
