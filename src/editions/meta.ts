import type { IMyloEditionMeta } from "../types.ts";
import type { ILocalizedEntry } from "../types.ts";

import {
  EMyloBlock,
  EMyloEditionFlags,
  EMyloEditionSlug,
  EMyloLineage,
} from "../types.ts";

function loc(
  en: string,
  es: string,
  de: string,
  fr: string,
  zh: string,
  jp: string,
): ILocalizedEntry {
  return { en, es, de, fr, zh, jp };
}

const ES_RACES: readonly EMyloLineage[] = Object.freeze([
  EMyloLineage.Knight,
  EMyloLineage.Dragon,
  EMyloLineage.Faerie,
]);

const HE_RACES: readonly EMyloLineage[] = Object.freeze([
  EMyloLineage.Hero,
  EMyloLineage.Olympian,
  EMyloLineage.Titan,
]);

const HD_RACES: readonly EMyloLineage[] = Object.freeze([
  EMyloLineage.Defender,
  EMyloLineage.Challenger,
  EMyloLineage.Shadow,
]);

const DR_RACES: readonly EMyloLineage[] = Object.freeze([
  EMyloLineage.Eternal,
  EMyloLineage.Pharaoh,
  EMyloLineage.Priest,
]);

const ESPADA_SAGRADA_META: IMyloEditionMeta = Object.freeze({
  slug: EMyloEditionSlug.EspadaSagrada,
  mediaSlug: "sacred-sword",
  code: "ES",
  block: EMyloBlock.PrimerBloqueClasico,
  flags: EMyloEditionFlags.Base,
  releaseOrder: 1,
  editionId: 19,
  expectedCount: 236,
  parentEdition: null,
  races: ES_RACES,
  label: loc(
    "Sacred Sword",
    "Espada Sagrada",
    "Heiliges Schwert",
    "Épée sacrée",
    "圣剑",
    "聖剣",
  ),
});

const CRUZADAS_META: IMyloEditionMeta = Object.freeze({
  slug: EMyloEditionSlug.Cruzadas,
  mediaSlug: "cruzadas",
  code: "CR",
  block: EMyloBlock.PrimerBloqueClasico,
  flags: EMyloEditionFlags.Extension,
  releaseOrder: 2,
  editionId: 43,
  expectedCount: 64,
  parentEdition: EMyloEditionSlug.EspadaSagrada,
  races: ES_RACES,
  label: loc(
    "Crusades",
    "Cruzadas",
    "Kreuzzüge",
    "Croisades",
    "十字军",
    "十字軍",
  ),
});

const HELENICA_META: IMyloEditionMeta = Object.freeze({
  slug: EMyloEditionSlug.Helenica,
  mediaSlug: "helenica",
  code: "HE",
  block: EMyloBlock.PrimerBloqueClasico,
  flags: EMyloEditionFlags.Base,
  releaseOrder: 3,
  editionId: 20,
  expectedCount: 236,
  parentEdition: null,
  races: HE_RACES,
  label: loc(
    "Hellenic",
    "Helénica",
    "Hellenisch",
    "Hellénique",
    "希腊神话",
    "ヘレニカ",
  ),
});

const IMPERIO_META: IMyloEditionMeta = Object.freeze({
  slug: EMyloEditionSlug.Imperio,
  mediaSlug: "imperio",
  code: "IM",
  block: EMyloBlock.PrimerBloqueClasico,
  flags: EMyloEditionFlags.Extension,
  releaseOrder: 4,
  editionId: 44,
  expectedCount: 64,
  parentEdition: EMyloEditionSlug.Helenica,
  races: HE_RACES,
  label: loc("Empire", "Imperio", "Imperium", "Empire", "罗马帝国", "帝国"),
});

const HIJOS_DE_DAANA_META: IMyloEditionMeta = Object.freeze({
  slug: EMyloEditionSlug.HijosDeDaana,
  mediaSlug: "hijos-de-daana",
  code: "HD",
  block: EMyloBlock.PrimerBloqueClasico,
  flags: EMyloEditionFlags.Base,
  releaseOrder: 5,
  editionId: 45,
  expectedCount: 237,
  parentEdition: null,
  races: HD_RACES,
  label: loc(
    "Children of Daana",
    "Hijos de Daana",
    "Kinder von Daana",
    "Fils de Daana",
    "达娜之子",
    "ダアナの子ら",
  ),
});

const TIERRAS_ALTAS_META: IMyloEditionMeta = Object.freeze({
  slug: EMyloEditionSlug.TierrasAltas,
  mediaSlug: "tierras-altas",
  code: "TA",
  block: EMyloBlock.PrimerBloqueClasico,
  flags: EMyloEditionFlags.Extension,
  releaseOrder: 6,
  editionId: 46,
  expectedCount: 129,
  parentEdition: EMyloEditionSlug.HijosDeDaana,
  races: HD_RACES,
  label: loc(
    "Highlands",
    "Tierras Altas",
    "Hochland",
    "Hautes Terres",
    "高地",
    "ハイランド",
  ),
});

const DOMINIOS_DE_RA_META: IMyloEditionMeta = Object.freeze({
  slug: EMyloEditionSlug.DominiosDeRa,
  mediaSlug: "dominios-de-ra",
  code: "DR",
  block: EMyloBlock.PrimerBloqueClasico,
  flags: EMyloEditionFlags.Base,
  releaseOrder: 7,
  editionId: 21,
  expectedCount: 236,
  parentEdition: null,
  races: DR_RACES,
  label: loc(
    "Domains of Ra",
    "Dominios de Ra",
    "Reiche des Ra",
    "Domaines de Râ",
    "拉之领域",
    "ラーの領域",
  ),
});

const ENCRUCIJADA_META: IMyloEditionMeta = Object.freeze({
  slug: EMyloEditionSlug.Encrucijada,
  mediaSlug: "encrucijada",
  code: "EN",
  block: EMyloBlock.PrimerBloqueClasico,
  flags: EMyloEditionFlags.Extension,
  releaseOrder: 8,
  editionId: 47,
  expectedCount: 128,
  parentEdition: EMyloEditionSlug.DominiosDeRa,
  races: DR_RACES,
  label: loc(
    "Crossroads",
    "Encrucijada",
    "Kreuzweg",
    "Croisée des chemins",
    "十字路口",
    "岐路",
  ),
});

/** Authoritative metadata for all 8 Primer Bloque Clásico editions (verified against api.myl.cl). */
export const MYLO_PRIMER_BLOQUE_EDITIONS: readonly IMyloEditionMeta[] =
  Object.freeze([
    ESPADA_SAGRADA_META,
    CRUZADAS_META,
    HELENICA_META,
    IMPERIO_META,
    HIJOS_DE_DAANA_META,
    TIERRAS_ALTAS_META,
    DOMINIOS_DE_RA_META,
    ENCRUCIJADA_META,
  ]);

export const MYLO_EDITION_META_BY_SLUG: Readonly<
  Record<EMyloEditionSlug, IMyloEditionMeta>
> = Object.freeze({
  [EMyloEditionSlug.EspadaSagrada]: ESPADA_SAGRADA_META,
  [EMyloEditionSlug.Cruzadas]: CRUZADAS_META,
  [EMyloEditionSlug.Helenica]: HELENICA_META,
  [EMyloEditionSlug.Imperio]: IMPERIO_META,
  [EMyloEditionSlug.HijosDeDaana]: HIJOS_DE_DAANA_META,
  [EMyloEditionSlug.TierrasAltas]: TIERRAS_ALTAS_META,
  [EMyloEditionSlug.DominiosDeRa]: DOMINIOS_DE_RA_META,
  [EMyloEditionSlug.Encrucijada]: ENCRUCIJADA_META,
});
