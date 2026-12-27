import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "061",
  name: {
    en: "Mandoble de Seth",
    es: "Mandoble de Seth",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Mandole de Seth gana 2 a la fuerza. Si es portada por Seth, cada vez que sea declarado atacante, tu oponente debe botar 3 cartas.",
  flavorText:
    "Mi hoja envenena esta tierra, soy el señor de la noche, el amo de estas tierras, la guerra separará a los hermanos y la sangre me hará más fuerte.",
  behavior: [],
  deferredReason:
    "Requires checking that specifically the equipped bearer is named Seth plus an attached-Weapon Attack trigger.",
  source: {
    recordId: 1809,
    torSlug: "mandoble-de-seth",
    catalogueName: "mandoble de seth",
  },
} satisfies IMyloCardEntry;
