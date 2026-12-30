import type { IMyloCardFacets } from "./facets.ts";
import type {
  IMyloDuelAbilityConfig,
  IMyloDuelCardConfig,
  IMyloDuelOperationConfig,
  EMyloDuelZone,
} from "./rules.ts";

export interface IWithSlug<T extends string = string> {
  slug: T;
}

export interface ILocalizedEntry {
  en: string;
  es: string;
  de: string;
  fr: string;
  zh: string;
  jp: string;
}

/**
 * Authoring records for the Mylo catalogue. They describe source printings
 * independently of the rules a running match can execute.
 */
export enum EMyloCardKind {
  Ally = "ally",
  Talisman = "talisman",
  Weapon = "weapon",
  Totem = "totem",
  Gold = "gold",
}

export enum EMyloLineage {
  None = "none",
  // Espada Sagrada + Cruzadas
  Knight = "knight",
  Faerie = "faerie",
  Dragon = "dragon",
  // Helénica + Imperio
  Hero = "hero",
  Olympian = "olympian",
  Titan = "titan",
  // Hijos de Daana + Tierras Altas
  Defender = "defender",
  Challenger = "challenger",
  Shadow = "shadow",
  // Dominios de Ra + Encrucijada
  Eternal = "eternal",
  Pharaoh = "pharaoh",
  Priest = "priest",
  Beast = "beast",
  Vampire = "vampire",
  Lycanthrope = "lycanthrope",
}

export enum EMyloRarity {
  Royal = "royal",
  Courtier = "courtier",
  Vassal = "vassal",
  Gold = "gold",
  UltraReal = "ultra-real",
  MegaReal = "mega-real",
}

export enum EMyloBlock {
  PrimeraEra = "primera-era",
  PrimerBloqueClasico = "primer-bloque-clasico",
}

export enum EMyloEditionSlug {
  EspadaSagrada = "espada-sagrada",
  Cruzadas = "cruzadas",
  Helenica = "helenica",
  Imperio = "imperio",
  HijosDeDaana = "hijos-de-daana",
  TierrasAltas = "tierras-altas",
  DominiosDeRa = "dominios-de-ra",
  Encrucijada = "encrucijada",
}

export enum EMyloEditionFlags {
  None = 0,
  Base = 1 << 10,
  Extension = 1 << 11,
}

export interface IMyloEditionMeta extends Readonly<
  IWithSlug<EMyloEditionSlug>
> {
  readonly mediaSlug: string;
  readonly code: string;
  readonly block: EMyloBlock;
  readonly flags: EMyloEditionFlags;
  readonly releaseOrder: number;
  readonly editionId: number;
  readonly expectedCount: number;
  readonly parentEdition: EMyloEditionSlug | null;
  readonly races: readonly EMyloLineage[];
  readonly label: ILocalizedEntry;
}

export enum EMyloPrintedKeywordFlags {
  None = 0,
  /** Deck-construction cap: maximum 1 copy in Castle (Única / Único). */
  Unique = 1 << 10,
  /** Legacy TOR cross-era dictionary tag (Luz). */
  Light = 1 << 11,
  /** In-play cap: controller may only control 1 copy in play (Errante). */
  Errante = 1 << 12,
  Indestructible = 1 << 13,
  Unbanishable = 1 << 14,
  Unblockable = 1 << 15,
  Fury = 1 << 16,
  Challenger = 1 << 17,
  Machinery = 1 << 18,
  Exhume = 1 << 19,
  Flash = 1 << 20,
  Mercenary = 1 << 21,
  Loyalty = 1 << 22,
}

export enum EMyloAbilityFamily {
  Uniqueness = "uniqueness",
  ModifyForce = "modify-force",
  Mill = "mill",
  Discard = "discard",
  Protection = "protection",
  RestrictActions = "restrict-actions",
  GenerateResource = "generate-resource",
  ResourceCost = "resource-cost",
  Search = "search",
  MoveOrReorder = "move-or-reorder",
  PlayPermission = "play-permission",
  WeaponAttachment = "weapon-attachment",
  AttackOrBlock = "attack-or-block",
  Banish = "banish",
  Destroy = "destroy",
  Draw = "draw",
  TemporaryControl = "temporary-control",
  CancelOrSuppress = "cancel-or-suppress",
  ChangeTypeOrRace = "change-type-or-race",
  LookOrReveal = "look-or-reveal",
  ExtraTurn = "extra-turn",
  DamageOrReflection = "damage-or-reflection",
  ChooseModeOrName = "choose-mode-or-name",
}

export interface IMyloPrintingSource {
  readonly recordId: number;
  readonly editionId: number;
  readonly printingNumber: string;
  readonly torSlug: string;
  readonly catalogueName: string;
  readonly unityArtworkId?: number | null;
}

export interface IMyloCardPrinting extends Readonly<IWithSlug> {
  readonly facets: IMyloCardFacets;
  readonly id: string;
  readonly editionSlug?: EMyloEditionSlug;
  readonly mediaSlug: string;
  readonly kind: EMyloCardKind;
  readonly lineage: EMyloLineage;
  readonly rarity: EMyloRarity;
  readonly cost: number;
  readonly force: number | null;
  readonly printedKeywords: EMyloPrintedKeywordFlags;
  /** Ability families in source order. An empty list means no ability was printed. */
  readonly abilityFamilies: readonly EMyloAbilityFamily[];
  /** Authoring notes for timing, targets, costs, and unresolved readings. */
  readonly abilityNotes: readonly string[];
  /** Printed Spanish ability text from TOR for display/audit only — never parsed for rules. */
  readonly abilityTextEs?: string;
  /** Printed Spanish flavor text from TOR for display/audit only. */
  readonly flavorText?: string;
  /** Printed Gold production value (defaults to 1 for Gold cards, 0 for non-Golds). */
  readonly goldValue?: number;
  /** Same-name deck limit when the printing overrides the standard cap. */
  readonly copyLimit?: number;
  readonly portraitPath: string;
  readonly source: IMyloPrintingSource;
}

export interface IMyloCardNamePair {
  readonly en: string;
  readonly es: string;
}

type Rules = typeof import("./rules.ts");
type Bits<K extends keyof Rules> = readonly (keyof Rules[K])[];
interface IFlagFields {
  printedKeywords: readonly (keyof typeof EMyloPrintedKeywordFlags)[];
  flags:
    | Bits<"EMyloDuelTargetFlags">
    | Bits<"EMyloDuelCardFlags">
    | Bits<"EMyloDuelForceModifierFlags">
    | Bits<"EMyloDuelRestrictionFlags">;
  cardFlags: Bits<"EMyloDuelCardFlags">;
  requiresFlags: Bits<"EMyloDuelCardFlags">;
  taxKindFlags: Bits<"EMyloDuelCardKindFlags">;
  sourceZones: Bits<"EMyloDuelZoneFlags">;
  denyZones: Bits<"EMyloDuelZoneFlags">;
  restoreZones: Bits<"EMyloDuelZoneFlags">;
  grantedCardFlags: Bits<"EMyloDuelCardFlags">;
  combatFlags: Bits<"EMyloDuelCombatFlags">;
  grantedCombatFlags: Bits<"EMyloDuelCombatFlags">;
  protectionFlags: Bits<"EMyloDuelProtectionFlags">;
  grantedProtectionFlags: Bits<"EMyloDuelProtectionFlags">;
  kindFlags: Bits<"EMyloDuelCardKindFlags">;
  restrictedKindFlags: Bits<"EMyloDuelCardKindFlags">;
  dynamicKindFlags: Bits<"EMyloDuelCardKindFlags">;
  restrictionFlags: Bits<"EMyloDuelRestrictionFlags">;
  lineageFlags: Bits<"EMyloDuelLineageFlags">;
  zones: Bits<"EMyloDuelZoneFlags">;
  dynamicZones: Bits<"EMyloDuelZoneFlags">;
  fromZones: Bits<"EMyloDuelZoneFlags">;
}

// Author wire values directly. This keeps entry files declarative even for
// nested choices, costs and conditional effects.
type Data<T> = T extends string
  ? `${T}`
  : T extends number
    ? number
    : T extends readonly (infer V)[]
      ? readonly Data<V>[]
      : T extends IMyloDuelOperationConfig
        ? OperationData
        : T extends object
          ? {
              readonly [K in keyof T]: K extends keyof IFlagFields
                ? IFlagFields[K] | number
                : Data<T[K]>;
            }
          : T;

type OperationData = Data<
  Omit<IMyloDuelOperationConfig, "maxTargetForce" | "fromZones">
> & {
  readonly maxTargetForce?: number | null;
  readonly fromZones?: IFlagFields["fromZones"] | number | `${EMyloDuelZone}`;
};

export interface IMyloBehaviorEntry {
  readonly defaults: Partial<Omit<OperationData, "kind">>;
  readonly text: Readonly<ILocalizedEntry>;
  readonly variants?: {
    readonly opponent?: ILocalizedEntry;
    readonly random?: ILocalizedEntry;
    readonly opponentRandom?: ILocalizedEntry;
    readonly one?: ILocalizedEntry;
    readonly explicitDuration?: ILocalizedEntry;
    readonly perMatchingAlly?: ILocalizedEntry;
  };
}

type PrintedFields = Omit<
  IMyloCardPrinting,
  | "facets"
  | "slug"
  | "id"
  | "mediaSlug"
  | "editionSlug"
  | "portraitPath"
  | "source"
>;
type Modifiers = Omit<
  IMyloDuelCardConfig,
  "id" | "kind" | "lineage" | "cost" | "force" | "abilities"
>;

export interface IMyloCardEntry extends Data<PrintedFields> {
  readonly printingNumber: string;
  readonly name: IMyloCardNamePair;
  readonly source: Omit<IMyloPrintingSource, "editionId" | "printingNumber">;
  readonly behavior?: readonly Data<IMyloDuelAbilityConfig>[];
  readonly flavorOnly?: 1;
  readonly rules?: Partial<Data<Modifiers>>;
  readonly deferredReason?: string;
  readonly original?: Data<Pick<IMyloCardPrinting, "kind" | "printedKeywords">>;
}

/** A supplied local printing without a verified external record ID. */
export interface IMyloLocalCardEntry extends Omit<
  IMyloCardEntry,
  "source" | "abilityTextEs" | "flavorOnly"
> {
  readonly ordinary?: 1;
  readonly source: {
    readonly legacyId: string;
    readonly catalogueName: string;
  };
}

/** Authored Mythos material. No external printing or inherited artwork. */
export interface IMythosOriginalEntry extends Omit<
  IMyloCardEntry,
  | "source"
  | "name"
  | "abilityTextEs"
  | "flavorText"
  | "deferredReason"
  | "original"
> {
  readonly name: ILocalizedEntry;
  readonly flavor: ILocalizedEntry;
  readonly source: {
    readonly origin: "mythos-original";
    readonly collection: string;
  };
}
