import type { IMyloBehaviorEntry } from "../../../types.ts";

export default {
  defaults: {
    maxTargetForce: null,
  },
  text: {
    en: "Send {cards} from your Castle to your graveyard",
    es: "Envía {cards} de tu Castillo al cementerio",
    de: "Lege {cards} von deiner Burg auf den Friedhof",
    fr: "Envoyez {cards} de votre Château au cimetière",
    zh: "将己方城堡的{cards}送入墓地",
    jp: "自分の城から{cards}墓地に送る",
  },
} satisfies IMyloBehaviorEntry;
