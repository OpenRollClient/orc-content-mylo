import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "072",
  name: {
    en: "Karnak",
    es: "Karnak",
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
    "Mientras Karnak esté en tu Línea de Apoyo, los Aliados en juego que no puedan ser declarados atacantes, no pueden ser afectados por Habilidades de cartas oponentes.",
  flavorText:
    "Toda la fe confluye a ti, la fuerza de los mundos alimenta las hermosas calles de Karnak; lo más sagrado del cielo, en la tierra.",
  behavior: [],
  deferredReason:
    "Requires a static aura granting ImmuneOpposingEffects specifically to Allies that cannot be declared attackers.",
  source: {
    recordId: 1820,
    torSlug: "karnak",
    catalogueName: "karnak",
  },
} satisfies IMyloCardEntry;
