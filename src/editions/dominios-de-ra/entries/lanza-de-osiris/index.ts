import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Lanza de Osiris",
    es: "Lanza de Osiris",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "royal",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["modify-force", "restrict-actions"],
  abilityNotes: [
    "Ra #158. Bearer gains two Force. On entry prevent one opposing Ally from attacking or blocking until it leaves play.",
  ],
  abilityTextEs:
    "En respuesta a que el portador sea afectado por una Habilidad oponente, puedes desterrar Lanza de Osiris para anular esa Habilidad, y tu oponente debe botar 3 cartas.",
  flavorText:
    "El blanco fuego de Osiris entre en la tierra y la fecundó. Los hijos del mundo crecieron fuertes, llenos de luz. Algunos, incluso, llevan el poema del viejo dios en sus gargantas.",
  rules: { forceModifiers: [{ amount: 2, condition: "bearer", lineage: "none" }] },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 0,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
            kindFlags: ["Ally"],
          },
          duration: "permanent",
          protectionFlags: ["CannotAttack", "CannotBlock"],
        },
      ],
    },
  ],
  source: {
    recordId: 1811,
    torSlug: "lanza-de-osiris",
    catalogueName: "lanza de osiris",
  },
} satisfies IMyloCardEntry;
