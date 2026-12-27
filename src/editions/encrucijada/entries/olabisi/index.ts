import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "330",
  name: {
    en: "Olabisi",
    es: "Olabisi",
  },
  kind: "ally",
  lineage: "priest",
  rarity: "vassal",
  cost: 2,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Olabisi no puede ser declarado atacante. En respuesta a la Fase de Asignación de Daño, destruye Olabisi para barajar 4 cartas.",
  flavorText:
    "Quisiera saber qué debo hacer para alcanzar la felicidad, cuando veo a mi pueblo en una tristeza tan grande. Soy la suma sacerdotisa de Isis, debo tener una respuesta antes que lleguen las tormentas.",
  behavior: [],
  deferredReason:
    "Requires activating in response to Damage Assignment during Combat without granting Flash play-from-hand permission.",
  source: {
    recordId: 9317,
    torSlug: "olabisi",
    catalogueName: "olabisi",
  },
} satisfies IMyloCardEntry;
