import type { IMyloBehaviorEntry } from "../../../types.ts";

export default {
  defaults: {
    maxTargetForce: null,
  },
  text: {
    en: "This card gains {delta} Force",
    es: "Esta carta gana {delta} de Fuerza",
    de: "Diese Karte erhält {delta} Stärke",
    fr: "Cette carte gagne {delta} en Force",
    zh: "此牌力量{delta}",
    jp: "このカードの戦力を{delta}する",
  },
} satisfies IMyloBehaviorEntry;
