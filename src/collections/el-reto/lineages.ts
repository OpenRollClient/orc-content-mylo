import { EMyloLineage } from "../../types.ts";

/**
 * Mythos design for the local edition 057 only. These are authoring choices,
 * not historical classifications. Every unlisted printing begins with None.
 * Shadow names the vampire role here. Only 017 qualifies for Kelpie.
 * Kordrag (102) adds Knight in play, including to itself and Sir Galahad
 * (139). Neither is a printed Knight for searches of the Castle.
 */
export const MYTHOS_EL_RETO_LINEAGES: ReadonlyMap<string, EMyloLineage> =
  new Map([
    ["017", EMyloLineage.Shadow], // Vampiro
    ["038", EMyloLineage.Faerie],
    ["048", EMyloLineage.Knight],
    ["055", EMyloLineage.Dragon], // Dragon Medieval
    ["056", EMyloLineage.Knight], // Gilgamesh
    ["058", EMyloLineage.Faerie],
    ["061", EMyloLineage.Faerie],
    ["062", EMyloLineage.Dragon],
    ["063", EMyloLineage.Knight],
    ["064", EMyloLineage.Faerie],
    ["071", EMyloLineage.Knight],
    ["081", EMyloLineage.Faerie],
    ["084", EMyloLineage.Faerie],
    ["089", EMyloLineage.Dragon],
    ["090", EMyloLineage.Faerie],
    ["092", EMyloLineage.Knight],
    ["095", EMyloLineage.Faerie],
    ["096", EMyloLineage.Knight], // Caballero Blanco
    ["104", EMyloLineage.Dragon],
    ["107", EMyloLineage.Knight], // Caballero Negro
    ["132", EMyloLineage.Knight], // Isthar
    ["141", EMyloLineage.Knight],
    ["147", EMyloLineage.Dragon], // Dragon Oriental
    ["148", EMyloLineage.Dragon], // Humbaba
    ["154", EMyloLineage.Knight], // Rey Arturo
    ["158", EMyloLineage.Knight], // Sir Gawain
    ["166", EMyloLineage.Dragon], // Nugua
    ["169", EMyloLineage.Dragon],
    ["171", EMyloLineage.Faerie],
  ]);
