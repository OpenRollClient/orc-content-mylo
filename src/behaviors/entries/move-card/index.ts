import type { IMyloBehaviorEntry } from "../../../types.ts";

export default {
  defaults: {
    maxTargetForce: null,
  },
  text: {
    en: "Move {cards} from {source} to {destination}",
    es: "Mueve {cards} desde {source} a {destination}",
    de: "Verschiebe {cards} aus {source} nach {destination}",
    fr: "Déplacez {cards} depuis {source} vers {destination}",
    zh: "将{cards}从{source}移至{destination}",
    jp: "{source}から{destination}に{cards}移す",
  },
} satisfies IMyloBehaviorEntry;
