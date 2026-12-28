import type { IMyloBehaviorEntry } from "../../../types.ts";

export default {
  defaults: {
    maxTargetForce: null,
  },
  variants: {
    explicitDuration: {
      en: "Modify Force by {delta}",
      es: "Modifica la Fuerza en {delta}",
      de: "Stärke um {delta} ändern",
      fr: "Modifiez la Force de {delta}",
      zh: "力量{delta}",
      jp: "戦力を{delta}する",
    },
  },
  text: {
    en: "Modify Force by {delta} this turn",
    es: "Modifica la Fuerza en {delta} este turno",
    de: "Stärke in diesem Zug um {delta} ändern",
    fr: "Modifiez la Force de {delta} ce tour-ci",
    zh: "本回合力量{delta}",
    jp: "このターン中、戦力を{delta}する",
  },
} satisfies IMyloBehaviorEntry;
