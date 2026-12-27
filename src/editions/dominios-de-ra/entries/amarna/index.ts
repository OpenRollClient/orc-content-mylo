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
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
            zones: ["Defense"],
          },
          duration: "while-source-in-play",
          protectionFlags: ["CannotAttack", "ImmuneOpposingEffects"],
        },
      ],
    },
  ],
  rules: {
    flags: ["Errante"],
  },
  source: {
    recordId: 1817,
    torSlug: "amarna",
    catalogueName: "amarna",
  },
} satisfies IMyloCardEntry;
