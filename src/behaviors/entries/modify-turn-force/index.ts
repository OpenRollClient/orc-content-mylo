import type { IMyloBehaviorEntry } from "../../../types.ts";

export default {
  defaults: {
    maxTargetForce: null,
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
