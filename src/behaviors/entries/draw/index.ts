import type { IMyloBehaviorEntry } from "../../../types.ts";

export default {
  defaults: {
    maxTargetForce: null,
    amount: 1,
    fromZones: "castle",
  },
  text: {
    en: "Draw {cards} from {source}",
    es: "Roba {cards} de {source}",
    de: "Ziehe {cards} aus {source}",
    fr: "Piochez {cards} depuis {source}",
    zh: "从{source}抽{cards}",
    jp: "{source}から{cards}引く",
  },
  variants: {
    opponent: {
      en: "Your opponent draws {cards} from {source}",
      es: "Tu oponente roba {cards} de {source}",
      de: "Der Gegner zieht {cards} aus {source}",
      fr: "L’adversaire pioche {cards} depuis {source}",
      zh: "对手从{source}抽{cards}",
      jp: "相手は{source}から{cards}引く",
    },
  },
} satisfies IMyloBehaviorEntry;
