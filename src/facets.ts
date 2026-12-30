import {
  EMyloDuelCardKindFlags,
  EMyloDuelLineageFlags,
  EMyloDuelAbilityTrigger as Trigger,
  EMyloDuelCardFlags as Card,
  EMyloDuelChoiceKind as Choice,
  EMyloDuelCombatFlags as Combat,
  EMyloDuelConditionKind as Condition,
  EMyloDuelCostKind as Cost,
  EMyloDuelForceModifierFlags as Modifier,
  EMyloDuelMovePlacement as Placement,
  EMyloDuelOperation as Op,
  EMyloDuelPreventKind as Prevent,
  EMyloDuelProtectionFlags as Protection,
  EMyloDuelRestrictionFlags as Restriction,
  EMyloDuelZone as Zone,
} from "./rules.ts";
import type {
  IMyloDuelAbilityConfig,
  IMyloDuelAuraConfig,
  IMyloDuelCardConfig,
  IMyloDuelConditionConfig,
  IMyloDuelOperationConfig,
} from "./rules.ts";
import {
  EMyloAbilityFamily,
  EMyloCardKind,
  EMyloLineage,
  EMyloPrintedKeywordFlags,
  EMyloRarity,
} from "./types.ts";

export {
  EMyloDuelCardKindFlags,
  EMyloDuelLineageFlags,
  EMyloPrintedKeywordFlags,
};

export enum EMyloRarityFlags {
  None = 0,
  Royal = 1 << 10,
  Courtier = 1 << 11,
  Vassal = 1 << 12,
  Gold = 1 << 13,
  UltraReal = 1 << 14,
  MegaReal = 1 << 15,
}

// Separate from EMyloEditionFlags, which describes base vs extension.
export enum EMyloCardEditionFlags {
  None = 0,
  EspadaSagrada = 1 << 10,
  Cruzadas = 1 << 11,
  Helenica = 1 << 12,
  Imperio = 1 << 13,
  HijosDeDaana = 1 << 14,
  TierrasAltas = 1 << 15,
  DominiosDeRa = 1 << 16,
  Encrucijada = 1 << 17,
  ElReto = 1 << 18,
  Glasswater = 1 << 19,
  Emberline = 1 << 20,
  Rootward = 1 << 21,
  Starfall = 1 << 22,
  Hushvale = 1 << 23,
}

export enum EMyloAbilityFamilyFlags {
  None = 0,
  Uniqueness = 1 << 10,
  ModifyForce = 1 << 11,
  Mill = 1 << 12,
  Discard = 1 << 13,
  Protection = 1 << 14,
  RestrictActions = 1 << 15,
  GenerateResource = 1 << 16,
  ResourceCost = 1 << 17,
  Search = 1 << 18,
  MoveOrReorder = 1 << 19,
  PlayPermission = 1 << 20,
  WeaponAttachment = 1 << 21,
  AttackOrBlock = 1 << 22,
  Banish = 1 << 23,
  Destroy = 1 << 24,
  Draw = 1 << 25,
  TemporaryControl = 1 << 26,
  CancelOrSuppress = 1 << 27,
  ChangeTypeOrRace = 1 << 28,
  LookOrReveal = 1 << 29,
}

export enum EMyloAbilityFamilyExtraFlags {
  None = 0,
  ExtraTurn = 1 << 10,
  DamageOrReflection = 1 << 11,
  ChooseModeOrName = 1 << 12,
}

export interface IMyloCardFacets {
  readonly kindFlags: EMyloDuelCardKindFlags;
  readonly lineageFlags: EMyloDuelLineageFlags;
  readonly rarityFlags: EMyloRarityFlags;
  readonly editionFlags: EMyloCardEditionFlags;
  readonly keywordFlags: EMyloPrintedKeywordFlags;
  readonly familyFlags: EMyloAbilityFamilyFlags;
  readonly familyExtraFlags: EMyloAbilityFamilyExtraFlags;
}

export interface IMyloFacetSource {
  readonly kind: string;
  readonly lineage: string;
  readonly rarity: string;
  readonly printedKeywords: number;
  readonly abilityFamilies: readonly string[];
  readonly behavior?: readonly IMyloDuelAbilityConfig[];
  readonly rules?: Partial<IMyloDuelCardConfig>;
}

const editions = new Map<number, EMyloCardEditionFlags>([
  [19, EMyloCardEditionFlags.EspadaSagrada],
  [43, EMyloCardEditionFlags.Cruzadas],
  [20, EMyloCardEditionFlags.Helenica],
  [44, EMyloCardEditionFlags.Imperio],
  [45, EMyloCardEditionFlags.HijosDeDaana],
  [46, EMyloCardEditionFlags.TierrasAltas],
  [21, EMyloCardEditionFlags.DominiosDeRa],
  [47, EMyloCardEditionFlags.Encrucijada],
  [57, EMyloCardEditionFlags.ElReto],
  [701, EMyloCardEditionFlags.Glasswater],
  [702, EMyloCardEditionFlags.Emberline],
  [703, EMyloCardEditionFlags.Rootward],
  [704, EMyloCardEditionFlags.Starfall],
  [705, EMyloCardEditionFlags.Hushvale],
]);

// Pair the authoring vocabulary with explicit named bits. Numeric enum reverse
// keys, inherited properties and composite names can never act as wire slugs.
function bySlug<T extends number>(
  names: Readonly<Record<string, string>>,
  flags: Readonly<Record<string, T | string>>,
): ReadonlyMap<string, T> {
  const index = new Map<string, T>();
  for (const [name, slug] of Object.entries(names)) {
    const bit = flags[name];
    if (typeof bit === "number") index.set(slug, bit);
  }
  return index;
}

function required<K, V>(table: ReadonlyMap<K, V>, key: K, field: string): V {
  const value = table.get(key);
  if (value === undefined) throw new Error("Unknown " + field + " " + key);
  return value;
}

const kinds = bySlug(EMyloCardKind, EMyloDuelCardKindFlags);
const lineages = bySlug(EMyloLineage, EMyloDuelLineageFlags);
const rarities = bySlug(EMyloRarity, EMyloRarityFlags);
const F = EMyloAbilityFamilyFlags;
const X = EMyloAbilityFamilyExtraFlags;
const families = bySlug(EMyloAbilityFamily, F);
const extraFamilies = bySlug(EMyloAbilityFamily, X);
const keywords = Object.values(EMyloPrintedKeywordFlags).reduce<number>(
  (mask, value) => (typeof value === "number" ? mask | value : mask),
  EMyloPrintedKeywordFlags.None,
);

// Explicitly classify every interpreter operation. None means the payload
// supplies the family, or this vocabulary has no exact category for the effect.
const operationFamilies: Readonly<
  Record<Op, readonly [EMyloAbilityFamilyFlags, EMyloAbilityFamilyExtraFlags?]>
> = {
  [Op.InvokeAbility]: [F.None],
  [Op.ExchangeTop]: [F.MoveOrReorder],
  [Op.StoreCard]: [F.MoveOrReorder],
  [Op.SkipPhase]: [F.RestrictActions],
  [Op.Draw]: [F.Draw],
  [Op.MillOpponent]: [F.Mill, X.DamageOrReflection],
  [Op.DestroyOpponentAlly]: [F.Destroy],
  [Op.IncreaseOwnForce]: [F.ModifyForce],
  [Op.ModifyTurnForce]: [F.ModifyForce],
  [Op.ScheduleSelfDestruction]: [F.Destroy],
  [Op.Destroy]: [F.Destroy],
  [Op.MillOpponentByDestroyedForce]: [F.Mill, X.DamageOrReflection],
  [Op.ProtectBearer]: [F.Protection | F.WeaponAttachment],
  [Op.IncreaseBearerForce]: [F.ModifyForce | F.WeaponAttachment],
  [Op.Banish]: [F.Banish],
  [Op.RemoveFromGame]: [F.MoveOrReorder],
  [Op.MoveCard]: [F.MoveOrReorder],
  [Op.SearchZone]: [F.Search | F.MoveOrReorder],
  [Op.LookAndReorder]: [F.LookOrReveal | F.MoveOrReorder],
  [Op.RevealCards]: [F.LookOrReveal],
  [Op.DiscardCards]: [F.Discard],
  [Op.GenerateGold]: [F.GenerateResource],
  [Op.ModifyCost]: [F.ResourceCost],
  [Op.StealControl]: [F.TemporaryControl],
  [Op.GrantFlags]: [F.None],
  [Op.ApplyAura]: [F.None],
  [Op.RemoveFlags]: [F.CancelOrSuppress],
  [Op.ChangeKindOrLineage]: [F.ChangeTypeOrRace],
  [Op.SuppressAbilities]: [F.CancelOrSuppress],
  [Op.CounterPlay]: [F.CancelOrSuppress],
  [Op.CancelAbilityOrAttack]: [F.CancelOrSuppress],
  [Op.PreventEffect]: [F.Protection],
  [Op.ReflectDamage]: [F.None, X.DamageOrReflection],
  [Op.ChooseMode]: [F.None, X.ChooseModeOrName],
  [Op.CopyCard]: [F.None],
  [Op.TransferWeapon]: [F.WeaponAttachment | F.MoveOrReorder],
  [Op.PayGold]: [F.ResourceCost],
  [Op.RedirectAbility]: [F.None],
  [Op.GrantExtraTurn]: [F.None, X.ExtraTurn],
  [Op.RestrictAction]: [F.RestrictActions],
  [Op.PlayPermission]: [F.PlayPermission],
  [Op.RegroupCard]: [F.MoveOrReorder],
  [Op.LoseGame]: [F.None],
  [Op.ForceBlock]: [F.RestrictActions | F.AttackOrBlock],
  [Op.MillSelf]: [F.Mill],
  [Op.SetForce]: [F.ModifyForce],
  [Op.OpponentChoice]: [F.None, X.ChooseModeOrName],
  [Op.TopNBranch]: [F.LookOrReveal | F.MoveOrReorder],
};

const costFamilies: Readonly<Record<Cost, EMyloAbilityFamilyFlags>> = {
  [Cost.Gold]: F.ResourceCost,
  [Cost.DiscardHand]: F.Discard,
  [Cost.BanishFromZone]: F.Banish,
  [Cost.DestroyOwn]: F.Destroy,
  [Cost.DestroySelf]: F.Destroy,
  [Cost.MillSelf]: F.Mill,
  [Cost.SacrificeSelf]: F.Destroy,
  [Cost.PayGoldRestricted]: F.ResourceCost,
  [Cost.PaySelfGold]: F.ResourceCost,
  [Cost.BanishSelf]: F.Banish,
  [Cost.ShuffleSelfIntoCastle]: F.MoveOrReorder,
  [Cost.ReturnSelfToHand]: F.MoveOrReorder,
  [Cost.PayTargetCost]: F.ResourceCost,
  [Cost.DestroyOwnGold]: F.Destroy,
  [Cost.BanishOwnGold]: F.Banish,
  [Cost.MoveSelfToCastleBottom]: F.MoveOrReorder,
  [Cost.ReturnOwnToHand]: F.MoveOrReorder,
  [Cost.ShuffleOwnIntoCastle]: F.MoveOrReorder,
};

function flags(
  card = Card.None,
  protection = Protection.None,
  combat = Combat.None,
  restriction = Restriction.None,
): EMyloAbilityFamilyFlags {
  let mask = F.None;
  if (card & (Card.Unique | Card.Errante)) mask |= F.Uniqueness;
  if (card & (Card.Flash | Card.Exhume | Card.BattleOnly | Card.VigilOnly))
    mask |= F.PlayPermission;
  if (
    card &
      (Card.CannotBearWeapon |
        Card.SupportLineWeapon |
        Card.UnlimitedWeapons |
        Card.BearerUnblockable |
        Card.BearerImmuneOpposingAllyAbilities |
        Card.BearerTalismanProtected) ||
    combat & (Combat.WeaponFreeEquip | Combat.AllowOpposingEquip)
  )
    mask |= F.WeaponAttachment;
  if (
    card &
      (Card.Unblockable |
        Card.BearerUnblockable |
        Card.AttackOnEntry |
        Card.BlockOnly |
        Card.Challenger) ||
    combat &
      (Combat.CanBeBlocked |
        Combat.CanBlockUnblockable |
        Combat.MustBlock |
        Combat.MustAttack |
        Combat.CannotAttackAlone |
        Combat.OnlyDeclaredAttacker |
        Combat.CanBlockMultiple |
        Combat.CanBeBlocked |
        Combat.BearerCannotBlock |
        Combat.BearerCannotAttack |
        Combat.BearerMustAttack |
        Combat.BearerCanBlockUnblockable |
        Combat.DamageAsUnblocked) ||
    protection &
      (Protection.CannotAttack |
        Protection.CannotBlock |
        Protection.BearerAttackOnEntry) ||
    restriction &
      (Restriction.NoAttack | Restriction.NoBlock | Restriction.MaxOneAttacker)
  )
    mask |= F.AttackOrBlock;
  if (
    card &
      (Card.Indestructible |
        Card.Unbanishable |
        Card.BearerTalismanProtected |
        Card.BearerImmuneOpposingAllyAbilities) ||
    combat &
      (Combat.BearerCannotBeShuffled |
        Combat.BearerImmuneOpposingEffects |
        Combat.CannotBeShuffled |
        Combat.NoCounter |
        Combat.CannotBeTargetedByOpposing |
        Combat.CannotBeDestroyedByAbilities) ||
    protection &
      (Protection.ImmuneTalismans |
        Protection.ImmuneAbilities |
        Protection.ImmuneWeapons |
        Protection.ImmuneTotems |
        Protection.ImmuneOpposingEffects |
        Protection.ImmuneOpposingAllies |
        Protection.ImmuneOpposingTalismans |
        Protection.CannotBeTargeted |
        Protection.CannotBeDestroyedByCombat |
        Protection.CannotBeCountered |
        Protection.BearerIndestructible |
        Protection.BearerUnbanishable |
        Protection.BearerImmuneAbilities |
        Protection.ProtectedFromDamage |
        Protection.CannotLeavePlay)
  )
    mask |= F.Protection;
  if (
    restriction ||
    protection &
      (Protection.CannotAttack |
        Protection.CannotBlock |
        Protection.CannotRegroup) ||
    card & (Card.CannotBearWeapon | Card.BlockOnly)
  )
    mask |= F.RestrictActions;
  return mask;
}

function condition(value?: IMyloDuelConditionConfig): EMyloAbilityFamilyFlags {
  switch (value?.kind) {
    case Condition.SourceAttacked:
    case Condition.SourceAttacking:
    case Condition.SourceBlocking:
    case Condition.SourceBlockedThisTurn:
    case Condition.DeclaredAttack:
      return F.AttackOrBlock;
    case Condition.BearerAttacked:
      return F.WeaponAttachment | F.AttackOrBlock;
    case Condition.HasAttachedWeapon:
    case Condition.BearerMatches:
      return F.WeaponAttachment;
    default:
      return F.None;
  }
}

class FamilyMasks {
  main = F.None;
  extra = X.None;

  aura(a: IMyloDuelAuraConfig) {
    this.main |=
      condition(a.condition) |
      flags(a.cardFlags, a.protectionFlags, a.combatFlags, a.restrictionFlags);
    if (
      a.denyPlays ||
      a.denyZones ||
      a.preventGoldGeneration ||
      a.preventReserve ||
      a.preventShuffleFromGrave ||
      a.blockTurnActivations ||
      a.maxPlaysPerTurn !== undefined ||
      a.maxPlaysPerBattle !== undefined ||
      a.drawInFinalOnly ||
      a.handSizeCap !== undefined
    )
      this.main |= F.RestrictActions;
    if (a.suppress || a.suspendContinuous || a.silenceOnReplay)
      this.main |= F.CancelOrSuppress;
    if (
      a.hideHand ||
      a.protectGold ||
      a.protectHand ||
      a.preventCounter ||
      a.preventMill ||
      a.ignoreSuppression ||
      a.destroyedOnlyBy ||
      a.cannotBeDestroyedBy ||
      a.resistOpposingAllyRemoval ||
      a.preventForceEffects
    )
      this.main |= F.Protection;
    if (
      a.forceDelta ||
      a.forceMultiplier !== undefined ||
      a.setForce !== undefined ||
      a.noForceGains ||
      a.invertGains ||
      a.ignoreForce
    )
      this.main |= F.ModifyForce;
    if (
      a.extraWeaponSlots ||
      a.weaponFreeEquip ||
      a.allowOpposingEquip ||
      a.requiresWeapon ||
      a.bearerOnly
    )
      this.main |= F.WeaponAttachment;
    if (a.attackGold || a.preventAttackFromForce !== undefined)
      this.main |= F.AttackOrBlock;
    if (a.targetGoldTax || a.attackGold) this.main |= F.ResourceCost;
    if (a.millOnPlay) this.main |= F.Mill;
    if (a.restoreZones) this.main |= F.PlayPermission;
    if (a.doubleReserve) this.main |= F.GenerateResource;
    if (a.uniqueInPlay) this.main |= F.Uniqueness;
    if (a.removeLineage) this.main |= F.ChangeTypeOrRace;
    if (a.directDamageDelta) this.extra |= X.DamageOrReflection;
    if (a.revealHand) this.main |= F.LookOrReveal;
    if (a.banishOnPlay) this.main |= F.Banish;
    if (a.banishGraveyard) this.main |= F.Banish;
    if (a.returnOnDestruction) this.main |= F.MoveOrReorder;
    if (a.drawBottom) this.main |= F.Draw;
  }

  operation(op: IMyloDuelOperationConfig) {
    const [main, extra = X.None] = operationFamilies[op.kind];
    // An inspection neither moves nor reorders the inspected cards. Keep
    // any movement contributed by another operation on this same printing.
    const effect =
      op.kind === Op.LookAndReorder && op.inspectOnly ? F.LookOrReveal : main;
    this.main |= effect | condition(op.condition);
    if (op.protectNextPlay || op.protectWhileSource) this.main |= F.Protection;
    if (op.discardBothHandsFirst) this.main |= F.Discard;
    if (op.copyForceAndAbilities) this.main |= F.ModifyForce;
    if (op.preventAttackDamage) {
      this.main |= F.AttackOrBlock | F.Protection;
      this.extra |= X.DamageOrReflection;
    }
    this.extra |= extra;
    if (op.kind !== Op.RemoveFlags)
      this.main |= flags(
        op.cardFlags,
        op.protectionFlags,
        op.combatFlags,
        op.restrictionFlags,
      );
    if (op.aura) this.aura(op.aura);
    if (op.punisherCost) this.main |= costFamilies[op.punisherCost.kind];
    if (
      op.toZone === Zone.Banished ||
      op.matchZone === Zone.Banished ||
      op.missZone === Zone.Banished ||
      op.noMatchZone === Zone.Banished
    )
      this.main |= F.Banish;
    if (op.freePlay || op.freePlayForOwner) this.main |= F.PlayPermission;
    if (op.playCostDelta || op.matchGoldCost) this.main |= F.ResourceCost;
    for (const place of [
      op.placement,
      op.matchPlacement,
      op.missPlacement,
      op.noMatchPlacement,
    ]) {
      if (place === Placement.FreePlayAttackOnEntry)
        this.main |= F.AttackOrBlock | F.PlayPermission;
      if (place === Placement.DiscountedPlay || place === Placement.PaidPlay)
        this.main |= F.ResourceCost | F.PlayPermission;
      if (place === Placement.FreePlay) this.main |= F.PlayPermission;
    }
    if (
      op.joinsAttack ||
      op.allowAttack ||
      op.blockWithSource ||
      op.replaceBlocker ||
      op.cannotBlockLineage
    )
      this.main |= F.AttackOrBlock;
    if (
      op.preventKind === Prevent.CastleDamage ||
      op.preventKind === Prevent.CombatDamage
    )
      this.extra |= X.DamageOrReflection;
    if (op.suppressBeforeMove) this.main |= F.CancelOrSuppress;
    if (
      op.useName ||
      op.useLineage ||
      op.useKind ||
      op.chooseKind === Choice.ChooseCardName ||
      op.chooseKind === Choice.ChooseCardKind ||
      op.chooseKind === Choice.ChooseLineage ||
      op.chooseKind === Choice.ChooseMode
    )
      this.extra |= X.ChooseModeOrName;
    for (const branch of op.modes ?? []) {
      if (branch.cost) this.main |= costFamilies[branch.cost.kind];
      for (const child of branch.operations) this.operation(child);
    }
    for (const child of op.acceptOperations ?? []) this.operation(child);
    for (const child of op.fallbackOperations ?? []) this.operation(child);
  }

  ability(ability: IMyloDuelAbilityConfig) {
    this.main |= condition(ability.condition);
    if (
      ability.trigger === Trigger.Enter &&
      ability.condition &&
      ability.condition.kind !== Condition.None
    )
      this.main |= F.PlayPermission;
    if (
      (ability.responseAffectsSelf || ability.responseAffectsBearer) &&
      ability.operations.some((op) => op.kind === Op.RedirectAbility)
    )
      this.main |= F.Protection;
    if (ability.goldCost) this.main |= F.ResourceCost;
    if (
      ability.trigger === Trigger.Attack ||
      ability.trigger === Trigger.Block ||
      ability.trigger === Trigger.WasBlocked ||
      ability.trigger === Trigger.BearerAttack ||
      ability.trigger === Trigger.BearerBlockerSurvived
    )
      this.main |= F.AttackOrBlock;
    if (ability.trigger === Trigger.Equip || ability.responseAffectsBearer)
      this.main |= F.WeaponAttachment;
    for (const cost of ability.activationCosts ?? [])
      this.main |= costFamilies[cost.kind];
    for (const op of ability.operations) this.operation(op);
  }

  rules(rules: Partial<IMyloDuelCardConfig>) {
    this.main |= flags(rules.flags, rules.protectionFlags, rules.combatFlags);
    if (rules.destroyUnless)
      this.main |= F.Destroy | condition(rules.destroyUnless);
    if (rules.alsoKind || rules.alsoLineage || rules.grantAllyLineage)
      this.main |= F.ChangeTypeOrRace;
    if (rules.combat?.silenceRivalAbilities) this.main |= F.RestrictActions | F.CancelOrSuppress;
    if (rules.combat?.blockerDestructionMultiplier !== undefined)
      this.main |= F.Protection;
    if (rules.extraDamageWhen) this.main |= condition(rules.extraDamageWhen);
    if (rules.extraDamageWhen || rules.castleDamageMultiplier !== undefined)
      this.extra |= X.DamageOrReflection;
    if (
      rules.attackGate ||
      rules.attackCosts?.length ||
      rules.maxBlockCount ||
      rules.combat
    )
      this.main |= F.AttackOrBlock;
    if (rules.equipGate || rules.weaponCapacityBonus || rules.bearer)
      this.main |= F.WeaponAttachment;
    if (
      rules.bearer?.forceMultiplier !== undefined ||
      rules.combat?.forceMultiplier !== undefined ||
      rules.bearer?.blockerForce !== undefined
    )
      this.main |= F.ModifyForce;
    if (
      rules.bearer?.attackGold ||
      rules.bearer?.blockGold ||
      rules.bearer?.regroupGold ||
      rules.combat?.blockGold
    )
      this.main |= F.ResourceCost;
    if (rules.bearer?.attackMill) this.main |= F.Mill;
    if (rules.bearer?.suppressAbilities) this.main |= F.CancelOrSuppress;
    if (rules.bearer?.banishDamage) this.main |= F.Banish;
    if (rules.combat?.playCost)
      this.operation(rules.combat.playCost);
    if (rules.combat?.declarationCost)
      this.operation(rules.combat.declarationCost);
    if (rules.combat?.attackDeclarationCost)
      this.operation(rules.combat.attackDeclarationCost);
    for (const cost of rules.attackCosts ?? [])
      this.main |= costFamilies[cost.kind];
    for (const rule of rules.costModifiers ?? [])
      this.main |= F.ResourceCost | condition(rule.condition);
    for (const rule of rules.restrictions ?? [])
      this.main |=
        flags(undefined, undefined, undefined, rule.flags) |
        condition(rule.condition);
    for (const rule of rules.playPermissions ?? []) {
      this.main |= F.PlayPermission;
      if (rule.costDelta) this.main |= F.ResourceCost;
      if (rule.extraGoldPlays) this.main |= F.GenerateResource;
    }
    for (const aura of rules.auras ?? []) this.aura(aura);
    for (const mod of rules.forceModifiers ?? []) {
      if (mod.amount) this.main |= F.ModifyForce;
      this.main |=
        condition(mod.conditionGate) |
        flags(
          mod.grantedCardFlags,
          mod.grantedProtectionFlags,
          mod.grantedCombatFlags,
        );
      const granted = mod.flags ?? Modifier.None;
      if (granted & (Modifier.GrantsAttackOnEntry | Modifier.GrantsUnblockable))
        this.main |= F.AttackOrBlock;
      if (
        granted &
        (Modifier.GrantsIndestructible |
          Modifier.GrantsUnbanishable |
          Modifier.GrantsImmuneTalismans |
          Modifier.GrantsImmuneAbilities)
      )
        this.main |= F.Protection;
    }
  }
}

/** Compute only after resolving keyword and rule flags and compiling behavior.
 * Family masks include structured effects. Temporary grants never become
 * printed keywords, and no text or identity fields take part in classification.
 */
export function cardFacets(
  editionId: number,
  card: IMyloFacetSource,
): IMyloCardFacets {
  const keywordFlags = card.printedKeywords;
  if ((keywordFlags & keywords) !== keywordFlags)
    throw new Error("Invalid printed keyword flags");
  if (!Array.isArray(card.abilityFamilies))
    throw new Error("Invalid ability families");
  const masks = new FamilyMasks();
  for (const slug of card.abilityFamilies) {
    const main = families.get(slug);
    if (main !== undefined) masks.main |= main;
    else masks.extra |= required(extraFamilies, slug, "ability family");
  }
  if (
    keywordFlags &
    (EMyloPrintedKeywordFlags.Unique | EMyloPrintedKeywordFlags.Errante)
  )
    masks.main |= F.Uniqueness;
  if (
    keywordFlags &
    (EMyloPrintedKeywordFlags.Unblockable |
      EMyloPrintedKeywordFlags.Fury |
      EMyloPrintedKeywordFlags.Challenger)
  )
    masks.main |= F.AttackOrBlock;
  if (
    keywordFlags &
    (EMyloPrintedKeywordFlags.Unbanishable |
      EMyloPrintedKeywordFlags.Indestructible)
  )
    masks.main |= F.Protection;
  if (
    keywordFlags &
    (EMyloPrintedKeywordFlags.Exhume | EMyloPrintedKeywordFlags.Flash)
  )
    masks.main |= F.PlayPermission;
  if (card.rules) masks.rules(card.rules);
  for (const ability of card.behavior ?? []) masks.ability(ability);
  return Object.freeze({
    kindFlags: required(kinds, card.kind, "card kind"),
    lineageFlags: required(lineages, card.lineage, "lineage"),
    rarityFlags: required(rarities, card.rarity, "rarity"),
    editionFlags: required(editions, editionId, "edition ID"),
    keywordFlags,
    familyFlags: masks.main,
    familyExtraFlags: masks.extra,
  });
}
