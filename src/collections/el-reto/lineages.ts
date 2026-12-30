import { EMyloLineage } from "../../types.ts";

/**
 * Mythos design for the local edition 057 only. These are authoring choices,
 * not historical classifications. Every unlisted printing begins with None.
 * Vampire and Beast stay distinct from Primer Bloque lineages.
 * Knight granted during play does not modify printed Castle search eligibility.
 */
export const MYTHOS_EL_RETO_LINEAGES: ReadonlyMap<string, EMyloLineage> =
  new Map([
    ["005", EMyloLineage.Dragon],
    ["009", EMyloLineage.Beast],
    ["017", EMyloLineage.Vampire], // Vampiro
    ["034", EMyloLineage.Faerie],
    ["038", EMyloLineage.Faerie],
    ["048", EMyloLineage.Knight],
    ["055", EMyloLineage.Dragon], // Dragon Medieval
    ["056", EMyloLineage.Knight], // Gilgamesh
    ["058", EMyloLineage.Faerie],
    ["059", EMyloLineage.Faerie],
    ["061", EMyloLineage.Faerie],
    ["062", EMyloLineage.Dragon],
    ["063", EMyloLineage.Knight],
    ["064", EMyloLineage.Faerie],
    ["068", EMyloLineage.Lycanthrope],
    ["069", EMyloLineage.Lycanthrope],
    ["071", EMyloLineage.Knight],
    ["072", EMyloLineage.Vampire],
    ["081", EMyloLineage.Faerie],
    ["084", EMyloLineage.Faerie],
    ["089", EMyloLineage.Dragon],
    ["090", EMyloLineage.Faerie],
    ["092", EMyloLineage.Knight],
    ["095", EMyloLineage.Faerie],
    ["096", EMyloLineage.Knight], // Caballero Blanco
    ["099", EMyloLineage.Beast],
    ["102", EMyloLineage.Knight],
    ["104", EMyloLineage.Dragon],
    ["107", EMyloLineage.Knight], // Caballero Negro
    ["132", EMyloLineage.Knight], // Isthar
    ["139", EMyloLineage.Knight],
    ["141", EMyloLineage.Knight],
    ["142", EMyloLineage.Knight],
    ["146", EMyloLineage.Dragon],
    ["147", EMyloLineage.Dragon], // Dragon Oriental
    ["148", EMyloLineage.Dragon], // Humbaba
    ["151", EMyloLineage.Dragon],
    ["154", EMyloLineage.Knight], // Rey Arturo
    ["158", EMyloLineage.Knight], // Sir Gawain
    ["159", EMyloLineage.Faerie],
    ["166", EMyloLineage.Dragon], // Nugua
    ["169", EMyloLineage.Dragon],
    ["171", EMyloLineage.Faerie],
  ]);
