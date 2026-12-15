# Domain routing and evidence status

Every domain below exists. Generated-schema completeness is measured against pinned declarations; it is separate from load-path, runtime and permission verification. Handwritten UI helpers, XML, macros and CVars need their own source evidence. No checkmark means every API is tested.

## Installed skills

| Skill | Generated declarations (Retail / Forever / Classic) | Current ledger |
|---|---|---|
| [wow-addon-development](../../wow-addon-development/SKILL.md) | 0 / 0 / 0 | Workflow or non-generated surface; see skill |
| [wow-addon-structure](../../wow-addon-structure/SKILL.md) | 53 / 53 / 53 | [source schemas](../../wow-addon-structure/references/generated/README.md) |
| [wow-api-combat](../../wow-api-combat/SKILL.md) | 318 / 322 / 306 | [source schemas](../../wow-api-combat/references/generated/README.md) |
| [wow-api-events](../../wow-api-events/SKILL.md) | 2 / 2 / 2 | [source schemas](../../wow-api-events/references/generated/README.md) |
| [wow-api-framexml](../../wow-api-framexml/SKILL.md) | 0 / 0 / 0 | Workflow or non-generated surface; see skill |
| [wow-api-index](../../wow-api-index/SKILL.md) | 0 / 0 / 0 | Workflow or non-generated surface; see skill |
| [wow-api-lua-environment](../../wow-api-lua-environment/SKILL.md) | 92 / 91 / 42 | [source schemas](../../wow-api-lua-environment/references/generated/README.md) |
| [wow-api-settings-system](../../wow-api-settings-system/SKILL.md) | 394 / 384 / 279 | [source schemas](../../wow-api-settings-system/references/generated/README.md) |
| [wow-api-spells-abilities](../../wow-api-spells-abilities/SKILL.md) | 376 / 364 / 269 | [source schemas](../../wow-api-spells-abilities/references/generated/README.md) |
| [wow-api-talents](../../wow-api-talents/SKILL.md) | 286 / 278 / 140 | [source schemas](../../wow-api-talents/references/generated/README.md) |
| [wow-api-unit-player](../../wow-api-unit-player/SKILL.md) | 915 / 914 / 649 | [source schemas](../../wow-api-unit-player/references/generated/README.md) |
| [wow-api-widget](../../wow-api-widget/SKILL.md) | 1649 / 1645 / 1528 | [source schemas](../../wow-api-widget/references/generated/README.md) |
| [wow-api-xml-schema](../../wow-api-xml-schema/SKILL.md) | 0 / 0 / 0 | Workflow or non-generated surface; see skill |
| [wow-client-targets](../../wow-client-targets/SKILL.md) | 0 / 0 / 0 | Workflow or non-generated surface; see skill |
| [wow-controller-support](../../wow-controller-support/SKILL.md) | 0 / 0 / 0 | Workflow or non-generated surface; see skill |
| [wow-curseforge-packaging](../../wow-curseforge-packaging/SKILL.md) | 0 / 0 / 0 | Workflow or non-generated surface; see skill |
| [wow-lua-api](../../wow-lua-api/SKILL.md) | 207 / 207 / 116 | [source schemas](../../wow-lua-api/references/generated/README.md) |
| [wow-macro-commands](../../wow-macro-commands/SKILL.md) | 9 / 9 / 9 | [source schemas](../../wow-macro-commands/references/generated/README.md) |
| [wow-native-ui](../../wow-native-ui/SKILL.md) | 0 / 0 / 0 | Workflow or non-generated surface; see skill |
| [wow-ui-overhaul](../../wow-ui-overhaul/SKILL.md) | 0 / 0 / 0 | Workflow or non-generated surface; see skill |
| [wow-ui-skinning](../../wow-ui-skinning/SKILL.md) | 0 / 0 / 0 | Workflow or non-generated surface; see skill |

## Consolidated API catalog domains

These domains are stored directly under `wow-api-index` to keep skill discovery focused while preserving full schemas and `query.mjs --domain <domain>` lookups.

| Domain | Generated declarations (Retail / Forever / Classic) | Reference |
|---|---|---|
| `wow-api-achievements` | 20 / 20 / 20 | [source schemas](domains/wow-api-achievements/generated/README.md) |
| `wow-api-calendar-events` | 150 / 150 / 139 | [source schemas](domains/wow-api-calendar-events/generated/README.md) |
| `wow-api-collections` | 220 / 220 / 167 | [source schemas](domains/wow-api-collections/generated/README.md) |
| `wow-api-currency-economy` | 482 / 462 / 346 | [source schemas](domains/wow-api-currency-economy/generated/README.md) |
| `wow-api-encounters` | 356 / 350 / 274 | [source schemas](domains/wow-api-encounters/generated/README.md) |
| `wow-api-escape-sequences` | 0 / 0 / 0 | [historical baseline](domains/wow-api-escape-sequences/RETAIL-BASELINE.md) |
| `wow-api-group-lfg` | 298 / 296 / 209 | [source schemas](domains/wow-api-group-lfg/generated/README.md) |
| `wow-api-guild` | 87 / 87 / 80 | [source schemas](domains/wow-api-guild/generated/README.md) |
| `wow-api-housing` | 692 / 692 / 617 | [source schemas](domains/wow-api-housing/generated/README.md) |
| `wow-api-items-inventory` | 660 / 660 / 440 | [source schemas](domains/wow-api-items-inventory/generated/README.md) |
| `wow-api-map-navigation` | 260 / 260 / 147 | [source schemas](domains/wow-api-map-navigation/generated/README.md) |
| `wow-api-misc-systems` | 677 / 657 / 271 | [source schemas](domains/wow-api-misc-systems/generated/README.md) |
| `wow-api-professions` | 329 / 329 / 53 | [source schemas](domains/wow-api-professions/generated/README.md) |
| `wow-api-pvp` | 201 / 200 / 108 | [source schemas](domains/wow-api-pvp/generated/README.md) |
| `wow-api-quests` | 324 / 325 / 152 | [source schemas](domains/wow-api-quests/generated/README.md) |
| `wow-api-reputation` | 84 / 84 / 15 | [source schemas](domains/wow-api-reputation/generated/README.md) |
| `wow-api-social-chat` | 836 / 835 / 669 | [source schemas](domains/wow-api-social-chat/generated/README.md) |
| `wow-api-transmog` | 336 / 336 / 335 | [source schemas](domains/wow-api-transmog/generated/README.md) |
| `wow-api-weekly-rewards` | 29 / 29 / 0 | [source schemas](domains/wow-api-weekly-rewards/generated/README.md) |

## Complete system ownership

| Namespace / global / object / data system | Owner | Scope classification | Declared targets |
|---|---|---|---|
| `C_AccessibilityOptions` | wow-api-settings-system | client-system | retail, forever |
| `C_AccountInfo` | wow-api-settings-system | client-system | retail, forever, classic |
| `C_AccountStore` | wow-api-currency-economy | client-system | retail, forever, classic |
| `C_AchievementInfo` | wow-api-achievements | client-system | retail, forever, classic |
| `C_AchievementTelemetry` | wow-api-achievements | client-system | retail, forever, classic |
| `C_ActionBar` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `C_AddOnProfiler` | wow-addon-structure | client-system | retail, forever, classic |
| `C_AddOns` | wow-addon-structure | client-system | retail, forever, classic |
| `C_AdventureJournal` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_AdventureMap` | wow-api-quests | client-system | retail, forever, classic |
| `C_AlliedRaces` | wow-api-misc-systems | client-system | retail, forever |
| `C_AnimaDiversion` | wow-api-misc-systems | client-system | retail, forever |
| `C_ArdenwealdGardening` | wow-api-misc-systems | client-system | retail, forever |
| `C_AreaPoiInfo` | wow-api-map-navigation | client-system | retail, forever, classic |
| `C_ArtifactUI` | wow-api-items-inventory | client-system | retail, forever |
| `C_AssistedCombat` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `C_AuctionHouse` | wow-api-currency-economy | client-system | retail, forever, classic |
| `C_AuraContainerUtil` | wow-api-unit-player | client-system | retail, forever |
| `C_AutoComplete` | wow-api-social-chat | client-system | retail, forever, classic |
| `C_AutoLoot` | wow-api-items-inventory | client-system | retail, forever |
| `C_AzeriteEmpoweredItem` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_AzeriteEssence` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_AzeriteItem` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_Bank` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_BarberShop` | wow-api-transmog | client-system | retail, forever, classic |
| `C_BarberShopInternal` | wow-api-transmog | internal-or-restricted | retail, forever, classic |
| `C_BattleNet` | wow-api-social-chat | client-system | retail, forever, classic |
| `C_BattlePet` | wow-api-collections | client-system | retail, forever, classic |
| `C_BehavioralMessaging` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_BlackMarketInfo` | wow-api-currency-economy | client-system | retail, forever, classic |
| `C_BlizzCon2026` | wow-api-misc-systems | client-system | retail, forever |
| `C_Browser` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_CVar` | wow-api-settings-system | client-system | retail, forever, classic |
| `C_Calendar` | wow-api-calendar-events | client-system | retail, forever, classic |
| `C_CampaignInfo` | wow-api-quests | client-system | retail, forever |
| `C_CatalogShop` | wow-api-currency-economy | client-system | retail, forever, classic |
| `C_ChallengeMode` | wow-api-encounters | client-system | retail, forever, classic |
| `C_ChatBubbles` | wow-api-social-chat | client-system | retail, forever, classic |
| `C_ChatInfo` | wow-api-social-chat | client-system | retail, forever, classic |
| `C_ChromieTime` | wow-api-misc-systems | client-system | retail, forever |
| `C_CinematicList` | wow-api-misc-systems | client-system | retail, forever |
| `C_ClassColor` | wow-api-widget | client-system | retail, forever, classic |
| `C_ClassTalents` | wow-api-talents | client-system | retail, forever |
| `C_ClassTrial` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_ClickBindings` | wow-api-settings-system | client-system | retail, forever |
| `C_ClientScene` | wow-api-widget | client-system | retail, forever, classic |
| `C_Club` | wow-api-social-chat | client-system | retail, forever, classic |
| `C_ClubFinder` | wow-api-social-chat | client-system | retail, forever, classic |
| `C_ColorOverrides` | wow-api-widget | client-system | retail, forever, classic |
| `C_ColorUtil` | wow-api-widget | client-system | retail, forever, classic |
| `C_CombatAudioAlert` | wow-api-combat | client-system | retail, forever, classic |
| `C_CombatLog` | wow-api-combat | client-system | retail, forever, classic |
| `C_CombatLogInternal` | wow-api-combat | internal-or-restricted | retail, forever, classic |
| `C_CombatLogSecure` | wow-api-combat | internal-or-restricted | retail, forever, classic |
| `C_CombatText` | wow-api-combat | client-system | retail, forever, classic |
| `C_Commentator` | wow-api-combat | client-system | retail, forever, classic |
| `C_CompactUnitFrames` | wow-api-unit-player | client-system | retail, forever, classic |
| `C_ConfigurationWarnings` | wow-api-settings-system | client-system | retail, forever, classic |
| `C_ConsoleScriptCollection` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_Container` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_ContentTracking` | wow-api-quests | client-system | retail, forever |
| `C_ContributionCollector` | wow-api-reputation | client-system | retail, forever, classic |
| `C_CooldownViewer` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `C_CovenantCallings` | wow-api-misc-systems | client-system | retail, forever |
| `C_CovenantPreview` | wow-api-misc-systems | client-system | retail, forever |
| `C_CovenantSanctumUI` | wow-api-misc-systems | client-system | retail, forever |
| `C_Covenants` | wow-api-misc-systems | client-system | retail, forever |
| `C_CraftInfo` | wow-api-professions | client-system | classic |
| `C_CraftingOrders` | wow-api-professions | client-system | retail, forever |
| `C_CreatureInfo` | wow-api-unit-player | client-system | retail, forever, classic |
| `C_CurrencyInfo` | wow-api-currency-economy | client-system | retail, forever, classic |
| `C_Cursor` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_CursorUtil` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_CurveUtil` | wow-api-widget | client-system | retail, forever, classic |
| `C_DamageMeter` | wow-api-combat | client-system | retail, forever, classic |
| `C_DateAndTime` | wow-api-settings-system | client-system | retail, forever, classic |
| `C_DeathAlert` | wow-api-unit-player | client-system | retail, forever, classic |
| `C_DeathInfo` | wow-api-unit-player | client-system | retail, forever, classic |
| `C_DeathRecap` | wow-api-unit-player | client-system | retail, forever, classic |
| `C_DelvesUI` | wow-api-encounters | client-system | retail, forever |
| `C_Discord` | wow-api-social-chat | client-system | retail, forever |
| `C_DuelInfo` | wow-api-pvp | client-system | retail, forever, classic |
| `C_DurationUtil` | wow-api-widget | client-system | retail, forever, classic |
| `C_DyeColor` | wow-api-transmog | client-system | retail, forever, classic |
| `C_EditMode` | wow-api-widget | client-system | retail, forever, classic |
| `C_EncodingUtil` | wow-lua-api | client-system | retail, forever, classic |
| `C_EncounterEvents` | wow-api-encounters | client-system | retail, forever, classic |
| `C_EncounterInfo` | wow-api-encounters | client-system | retail, forever, classic |
| `C_EncounterJournal` | wow-api-encounters | client-system | retail, forever, classic |
| `C_EncounterTimeline` | wow-api-encounters | client-system | retail, forever, classic |
| `C_EncounterWarnings` | wow-api-encounters | client-system | retail, forever, classic |
| `C_EndOfMatchUI` | wow-api-pvp | client-system | retail, forever, classic |
| `C_Engraving` | wow-api-items-inventory | client-system | classic |
| `C_EquipmentSet` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_EventScheduler` | wow-api-calendar-events | client-system | retail, forever, classic |
| `C_EventToastManager` | wow-api-widget | client-system | retail, forever, classic |
| `C_EventUtils` | wow-api-events | client-system | retail, forever, classic |
| `C_ExpansionTrial` | wow-api-misc-systems | client-system | retail, forever |
| `C_ExternalEventURL` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_Flyout` | wow-api-spells-abilities | client-system | retail, forever |
| `C_FogOfWar` | wow-api-map-navigation | client-system | retail, forever, classic |
| `C_FrameManager` | wow-api-widget | client-system | retail, forever |
| `C_FriendList` | wow-api-social-chat | client-system | retail, forever, classic |
| `C_GMTicketInfo` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_GameModeExpBar` | wow-api-misc-systems | client-system | retail |
| `C_GamePad` | wow-api-settings-system | client-system | retail, forever, classic |
| `C_GameRules` | wow-api-settings-system | mixed-context | retail, forever, classic |
| `C_GamepadTargeting` | wow-api-settings-system | client-system | retail, forever |
| `C_GamepadUI` | wow-api-settings-system | client-system | retail, forever |
| `C_Garrison` | wow-api-misc-systems | client-system | retail, forever |
| `C_GenericWidgetDisplay` | wow-api-widget | client-system | retail, forever, classic |
| `C_Glue` | wow-api-misc-systems | front-end | retail, forever, classic |
| `C_GlyphInfo` | wow-api-talents | client-system | retail, forever, classic |
| `C_GossipInfo` | wow-api-quests | client-system | retail, forever, classic |
| `C_GuildBank` | wow-api-guild | client-system | retail, forever, classic |
| `C_GuildInfo` | wow-api-guild | client-system | retail, forever, classic |
| `C_HeirloomInfo` | wow-api-collections | client-system | retail, forever, classic |
| `C_HouseEditor` | wow-api-housing | client-system | retail, forever, classic |
| `C_HouseExterior` | wow-api-housing | client-system | retail, forever, classic |
| `C_Housing` | wow-api-housing | client-system | retail, forever, classic |
| `C_HousingBasicMode` | wow-api-housing | client-system | retail, forever, classic |
| `C_HousingBlueprint` | wow-api-housing | client-system | retail, forever |
| `C_HousingCatalog` | wow-api-housing | client-system | retail, forever, classic |
| `C_HousingCleanupMode` | wow-api-housing | client-system | retail, forever, classic |
| `C_HousingCustomizeMode` | wow-api-housing | client-system | retail, forever, classic |
| `C_HousingDecor` | wow-api-housing | client-system | retail, forever, classic |
| `C_HousingExpertMode` | wow-api-housing | client-system | retail, forever, classic |
| `C_HousingInspectMode` | wow-api-housing | client-system | retail, forever, classic |
| `C_HousingLayout` | wow-api-housing | client-system | retail, forever, classic |
| `C_HousingNeighborhood` | wow-api-housing | client-system | retail, forever, classic |
| `C_ImmersiveInteraction` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_IncomingSummon` | wow-api-unit-player | client-system | retail, forever, classic |
| `C_InputInterfaceStyle` | wow-api-settings-system | client-system | retail, forever |
| `C_InstanceEncounter` | wow-api-encounters | client-system | retail, forever, classic |
| `C_InstanceLeaver` | wow-api-encounters | client-system | retail, forever |
| `C_InterfaceFileManifest` | wow-addon-structure | client-system | retail, forever, classic |
| `C_Intl` | wow-lua-api | client-system | retail, forever |
| `C_InvasionInfo` | wow-api-misc-systems | client-system | retail, forever |
| `C_IslandsInfo` | wow-api-misc-systems | client-system | retail, forever |
| `C_IslandsQueue` | wow-api-misc-systems | client-system | retail, forever |
| `C_Item` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_ItemInteraction` | wow-api-items-inventory | client-system | retail, forever |
| `C_ItemSocketInfo` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_ItemText` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_ItemUpgrade` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_KeyBindings` | wow-api-settings-system | client-system | retail, forever, classic |
| `C_LFGInfo` | wow-api-group-lfg | client-system | retail, forever, classic |
| `C_LFGList` | wow-api-group-lfg | client-system | retail, forever, classic |
| `C_LFGListRoles` | wow-api-group-lfg | client-system | retail, forever, classic |
| `C_LegacySystem` | wow-api-talents | client-system | retail |
| `C_LegendaryCrafting` | wow-api-professions | client-system | retail, forever |
| `C_LevelLink` | wow-api-unit-player | client-system | retail, forever |
| `C_LevelSquish` | wow-api-unit-player | client-system | retail, forever |
| `C_LimitedInput` | wow-api-lua-environment | internal-or-restricted | retail, forever, classic |
| `C_LiveEvent` | wow-api-misc-systems | client-system | retail, forever |
| `C_LoadingScreen` | wow-api-settings-system | client-system | retail, forever, classic |
| `C_LobbyMatchmakerInfo` | wow-api-group-lfg | client-system | retail, forever, classic |
| `C_Log` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_Loot` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_LootFrame` | wow-api-items-inventory | client-system | retail, forever |
| `C_LootHistory` | wow-api-items-inventory | client-system | retail, forever |
| `C_LootJournal` | wow-api-items-inventory | client-system | retail, forever |
| `C_LoreText` | wow-api-misc-systems | client-system | retail, forever |
| `C_LossOfControl` | wow-api-combat | client-system | retail, forever, classic |
| `C_MacOptions` | wow-api-settings-system | platform-specific | retail, forever, classic |
| `C_Macro` | wow-macro-commands | client-system | retail, forever, classic |
| `C_Mail` | wow-api-currency-economy | client-system | retail, forever, classic |
| `C_MajorFactions` | wow-api-reputation | client-system | retail, forever |
| `C_Map` | wow-api-map-navigation | client-system | retail, forever, classic |
| `C_MapExplorationInfo` | wow-api-map-navigation | client-system | retail, forever, classic |
| `C_MawBuffs` | wow-api-misc-systems | client-system | retail |
| `C_MerchantFrame` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_Minimap` | wow-api-map-navigation | client-system | retail, forever, classic |
| `C_ModelInfo` | wow-api-widget | client-system | retail, forever, classic |
| `C_ModifiedInstance` | wow-api-encounters | client-system | retail, forever |
| `C_MountJournal` | wow-api-collections | client-system | retail, forever, classic |
| `C_MythicPlus` | wow-api-encounters | client-system | retail, forever, classic |
| `C_NamePlate` | wow-api-map-navigation | client-system | retail, forever, classic |
| `C_NamePlateManager` | wow-api-map-navigation | client-system | retail, forever, classic |
| `C_NameUtil` | wow-lua-api | client-system | retail, forever |
| `C_Navigation` | wow-api-map-navigation | client-system | retail, forever |
| `C_NeighborhoodInitiative` | wow-api-housing | client-system | retail, forever, classic |
| `C_NewItems` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_PaperDollInfo` | wow-api-unit-player | client-system | retail, forever, classic |
| `C_PartyInfo` | wow-api-group-lfg | client-system | retail, forever, classic |
| `C_PartyPose` | wow-api-group-lfg | client-system | retail, forever, classic |
| `C_PerksActivities` | wow-api-currency-economy | client-system | retail, forever |
| `C_PerksProgram` | wow-api-currency-economy | client-system | retail, forever |
| `C_PetBattles` | wow-api-collections | client-system | retail, forever, classic |
| `C_PetInfo` | wow-api-collections | client-system | retail, forever, classic |
| `C_PetJournal` | wow-api-collections | client-system | retail, forever, classic |
| `C_PhotoSharing` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_Ping` | wow-api-social-chat | client-system | retail, forever, classic |
| `C_PingSecure` | wow-api-social-chat | internal-or-restricted | retail, forever, classic |
| `C_Platform` | wow-api-settings-system | platform-specific | retail, forever, classic |
| `C_PlayerChoice` | wow-api-quests | client-system | retail, forever |
| `C_PlayerInfo` | wow-api-unit-player | client-system | retail, forever, classic |
| `C_PlayerInteractionManager` | wow-api-unit-player | client-system | retail, forever, classic |
| `C_PlayerMentorship` | wow-api-social-chat | client-system | retail, forever |
| `C_Pony` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_ProfSpecs` | wow-api-professions | client-system | retail, forever |
| `C_PvP` | wow-api-pvp | client-system | retail, forever, classic |
| `C_QuestChoice` | wow-api-quests | client-system | classic |
| `C_QuestHub` | wow-api-quests | client-system | retail, forever |
| `C_QuestInfoSystem` | wow-api-quests | client-system | retail, forever, classic |
| `C_QuestItemUse` | wow-api-quests | client-system | retail, forever |
| `C_QuestLine` | wow-api-quests | client-system | retail, forever, classic |
| `C_QuestLog` | wow-api-quests | client-system | retail, forever, classic |
| `C_QuestOffer` | wow-api-quests | client-system | retail, forever, classic |
| `C_QuestSession` | wow-api-quests | client-system | retail, forever, classic |
| `C_RaidLocks` | wow-api-encounters | client-system | retail, forever, classic |
| `C_RecentAllies` | wow-api-social-chat | client-system | retail, forever, classic |
| `C_RecruitAFriend` | wow-api-social-chat | client-system | retail, forever, classic |
| `C_Reforge` | wow-api-items-inventory | client-system | classic |
| `C_RemixArtifactUI` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_ReportSystem` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_Reputation` | wow-api-reputation | client-system | retail, forever, classic |
| `C_ResearchInfo` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_RestrictedActions` | wow-api-lua-environment | internal-or-restricted | retail, forever, classic |
| `C_Roleset` | wow-api-talents | client-system | retail, forever |
| `C_ScenarioInfo` | wow-api-encounters | client-system | retail, forever, classic |
| `C_ScrappingMachineUI` | wow-api-items-inventory | client-system | retail, forever |
| `C_ScribeUI` | wow-api-misc-systems | client-system | retail |
| `C_ScriptWarnings` | wow-api-lua-environment | client-system | retail, forever, classic |
| `C_ScriptedAnimations` | wow-api-widget | client-system | retail, forever, classic |
| `C_SeasonInfo` | wow-api-encounters | client-system | retail, forever |
| `C_Seasons` | wow-api-encounters | client-system | classic |
| `C_Secrets` | wow-api-combat | client-system | retail, forever, classic |
| `C_SecureTransfer` | wow-api-lua-environment | internal-or-restricted | retail, forever, classic |
| `C_SettingsUtil` | wow-api-settings-system | client-system | retail, forever, classic |
| `C_SkillInfo` | wow-api-professions | client-system | retail, forever, classic |
| `C_SocialQueue` | wow-api-group-lfg | client-system | retail, forever, classic |
| `C_SocialRestrictions` | wow-api-social-chat | client-system | retail, forever, classic |
| `C_SocialUI` | wow-api-social-chat | client-system | retail, forever |
| `C_Soulbinds` | wow-api-talents | client-system | retail, forever |
| `C_Sound` | wow-api-settings-system | client-system | retail, forever, classic |
| `C_SpecializationInfo` | wow-api-talents | client-system | retail, forever, classic |
| `C_Spell` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `C_SpellActivationOverlay` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `C_SpellBook` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `C_SpellDiminish` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `C_SplashScreen` | wow-api-misc-systems | client-system | retail, forever |
| `C_StableInfo` | wow-api-collections | client-system | retail, forever, classic |
| `C_StorePublic` | wow-api-currency-economy | client-system | retail, forever, classic |
| `C_StringUtil` | wow-lua-api | client-system | retail, forever, classic |
| `C_SummonInfo` | wow-api-unit-player | client-system | retail, forever, classic |
| `C_SuperTrack` | wow-api-map-navigation | client-system | retail, forever |
| `C_SwingTimer` | wow-api-combat | client-system | forever |
| `C_System` | wow-api-widget | client-system | retail, forever, classic |
| `C_SystemVisibilityManager` | wow-api-widget | client-system | retail, forever, classic |
| `C_TTSSettings` | wow-api-settings-system | client-system | retail, forever, classic |
| `C_TableUtil` | wow-lua-api | client-system | classic |
| `C_TalkingHead` | wow-api-misc-systems | client-system | retail, forever |
| `C_TaskQuest` | wow-api-quests | client-system | retail, forever, classic |
| `C_TaxiMap` | wow-api-map-navigation | client-system | retail, forever, classic |
| `C_Texture` | wow-api-widget | client-system | retail, forever, classic |
| `C_Timer` | wow-api-lua-environment | client-system | retail, forever, classic |
| `C_TimerunningUI` | wow-api-misc-systems | client-system | retail, forever |
| `C_TooltipComparison` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_TooltipInfo` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_ToyBoxInfo` | wow-api-collections | client-system | retail, forever, classic |
| `C_TradeInfo` | wow-api-currency-economy | client-system | retail, forever, classic |
| `C_TradeSkillUI` | wow-api-professions | client-system | retail, forever, classic |
| `C_Trainer` | wow-api-professions | client-system | retail, forever, classic |
| `C_TraitConfig` | wow-api-talents | client-system | retail, forever, classic |
| `C_Traits` | wow-api-talents | client-system | retail, forever, classic |
| `C_Transmog` | wow-api-transmog | client-system | retail, forever, classic |
| `C_TransmogCollection` | wow-api-transmog | client-system | retail, forever, classic |
| `C_TransmogOutfitInfo` | wow-api-transmog | client-system | retail, forever, classic |
| `C_TransmogSets` | wow-api-transmog | client-system | retail, forever, classic |
| `C_Tutorial` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_UI` | wow-api-widget | client-system | retail, forever, classic |
| `C_UIActionHandler` | wow-api-widget | client-system | retail, forever, classic |
| `C_UIColor` | wow-api-widget | client-system | retail, forever, classic |
| `C_UIFileAsset` | wow-api-widget | client-system | retail, forever, classic |
| `C_UIWidgetManager` | wow-api-widget | client-system | retail, forever, classic |
| `C_UnitAuras` | wow-api-unit-player | client-system | retail, forever, classic |
| `C_UserFeedback` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_Vehicle` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_VideoOptions` | wow-api-settings-system | client-system | retail, forever, classic |
| `C_VignetteInfo` | wow-api-map-navigation | client-system | retail, forever, classic |
| `C_VoiceChat` | wow-api-social-chat | client-system | retail, forever, classic |
| `C_WarbandScene` | wow-api-misc-systems | client-system | retail, forever |
| `C_Weather` | wow-api-misc-systems | client-system | retail, forever |
| `C_WeeklyRewards` | wow-api-weekly-rewards | client-system | retail, forever |
| `C_WoWHackAppearance` | wow-api-misc-systems | client-system | retail |
| `C_WoWHackCharacterStats` | wow-api-misc-systems | client-system | retail |
| `C_WorldLootObject` | wow-api-items-inventory | client-system | retail, forever, classic |
| `C_WorldSafeLocsUIInternal` | wow-api-misc-systems | internal-or-restricted | retail, forever |
| `C_WorldStateInfo` | wow-api-map-navigation | client-system | retail, forever, classic |
| `C_WowEntitlementInfo` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_WowSurvey` | wow-api-misc-systems | client-system | retail, forever, classic |
| `C_WowTokenUI` | wow-api-currency-economy | client-system | retail, forever, classic |
| `C_XMLUtil` | wow-api-widget | client-system | retail, forever, classic |
| `C_ZoneAbility` | wow-api-map-navigation | client-system | retail, forever |
| `Data:AccountConstants` | wow-api-settings-system | client-system | retail, forever, classic |
| `Data:Action` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Data:ActionBarShared` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Data:AddOnConstants` | wow-addon-structure | client-system | retail, forever |
| `Data:AddOnProfilerConstants` | wow-addon-structure | client-system | retail, forever, classic |
| `Data:AppearanceSource` | wow-api-transmog | client-system | retail, forever, classic |
| `Data:ArrowCalloutConstants` | wow-api-widget | client-system | retail, forever, classic |
| `Data:AsyncAssistActionsConstants` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Data:AuctionHouseConstants` | wow-api-currency-economy | client-system | retail, forever, classic |
| `Data:AuctionHouseEnums` | wow-api-currency-economy | client-system | retail, forever, classic |
| `Data:AuraContainerShared` | wow-api-unit-player | client-system | retail, forever |
| `Data:AutoCompleteShared` | wow-api-social-chat | client-system | retail, forever, classic |
| `Data:AzeriteConstants` | wow-api-items-inventory | client-system | retail, forever, classic |
| `Data:BagConstants` | wow-api-items-inventory | client-system | retail, forever, classic |
| `Data:Base` | wow-api-lua-environment | client-system | retail, forever, classic |
| `Data:BattleNetShared` | wow-api-social-chat | client-system | retail, forever |
| `Data:BattlePetConstants` | wow-api-collections | client-system | retail, forever, classic |
| `Data:BattlepayConstants` | wow-api-currency-economy | client-system | retail, forever, classic |
| `Data:BountyShared` | wow-api-quests | client-system | retail, forever, classic |
| `Data:ButtonState` | wow-api-widget | client-system | retail, forever, classic |
| `Data:CalendarConstants` | wow-api-calendar-events | client-system | retail, forever, classic |
| `Data:CameraConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:CatalogShopConstants` | wow-api-currency-economy | client-system | retail, forever, classic |
| `Data:CharacterCreationConstants` | wow-api-misc-systems | front-end | retail, forever, classic |
| `Data:CharacterCustomizationShared` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:CharacterSelectionConstants` | wow-api-misc-systems | front-end | retail, forever, classic |
| `Data:CharacterServicesConstants` | wow-api-misc-systems | front-end | retail, forever, classic |
| `Data:ChatConstants` | wow-api-social-chat | client-system | retail, forever, classic |
| `Data:ChatShared` | wow-api-social-chat | client-system | retail, forever, classic |
| `Data:CinematicConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:ClickBindingsConstants` | wow-api-settings-system | client-system | retail, forever |
| `Data:ClientSettings` | wow-api-settings-system | client-system | retail, forever, classic |
| `Data:ClubShared` | wow-api-social-chat | client-system | retail, forever, classic |
| `Data:Color` | wow-api-widget | client-system | retail, forever, classic |
| `Data:ColorOverrideConstants` | wow-api-widget | client-system | retail, forever, classic |
| `Data:CombatAudioAlertConstants` | wow-api-combat | client-system | retail, forever, classic |
| `Data:CombatAudioAlertShared` | wow-api-combat | client-system | retail, forever, classic |
| `Data:CombatLogConstants` | wow-api-combat | client-system | retail, forever, classic |
| `Data:CombatLogShared` | wow-api-combat | client-system | retail, forever, classic |
| `Data:CombatTextShared` | wow-api-combat | client-system | retail, forever, classic |
| `Data:CommentatorShared` | wow-api-combat | client-system | retail, forever, classic |
| `Data:ConfigurationWarningConstants` | wow-api-settings-system | client-system | retail, forever, classic |
| `Data:ContentTrackingTypes` | wow-api-quests | client-system | retail, forever, classic |
| `Data:CooldownFrameConstants` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Data:CooldownViewerConstants` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Data:CovenantCallingsConstants` | wow-api-misc-systems | client-system | retail, forever |
| `Data:CovenantSanctumConstants` | wow-api-misc-systems | client-system | retail, forever |
| `Data:CovenantsConstants` | wow-api-misc-systems | client-system | retail, forever |
| `Data:CraftingOrderUIConstants` | wow-api-professions | client-system | retail, forever |
| `Data:CraftingOrderUIShared` | wow-api-professions | client-system | retail, forever |
| `Data:CurrencyConstants` | wow-api-currency-economy | client-system | retail, forever, classic |
| `Data:CurrencyConstants_Classic` | wow-api-currency-economy | client-system | classic |
| `Data:CurrencyConstants_Mainline` | wow-api-currency-economy | client-system | retail, forever |
| `Data:CursorConst` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:DamageConstants` | wow-api-combat | client-system | retail, forever, classic |
| `Data:DamageMeterConstants` | wow-api-combat | client-system | retail, forever, classic |
| `Data:DeathRecapConstants` | wow-api-unit-player | client-system | retail, forever |
| `Data:DelvesConstants` | wow-api-encounters | client-system | retail, forever, classic |
| `Data:DiscordConstants` | wow-api-social-chat | client-system | retail, forever |
| `Data:DistrictConstants` | wow-api-misc-systems | client-system | retail, forever |
| `Data:DungeonEncounterConstants` | wow-api-encounters | client-system | retail, forever, classic |
| `Data:DurationTextBindingShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:DyeColorInfoShared` | wow-api-transmog | client-system | retail, forever, classic |
| `Data:EditModeManagerConstants` | wow-api-widget | client-system | retail, forever, classic |
| `Data:EditModeManagerConstants_Classic` | wow-api-widget | client-system | classic |
| `Data:EncodingUtilConstants` | wow-lua-api | client-system | retail, forever, classic |
| `Data:EncounterEventsShared` | wow-api-encounters | client-system | retail, forever, classic |
| `Data:EncounterJournalConstants` | wow-api-encounters | client-system | retail, forever, classic |
| `Data:EncounterTimelineConstants` | wow-api-encounters | client-system | retail, forever, classic |
| `Data:EventSchedulerConstants` | wow-api-calendar-events | client-system | retail, forever, classic |
| `Data:ExpansionConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:ExpansionLandingPageConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:ExpansionLevelConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:ForbiddenAspectConstants` | wow-api-lua-environment | client-system | retail, forever |
| `Data:FrameAPIModelSceneFrameShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:GARRISON_FOLLOWER_TYPEConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:GARRISON_TYPEConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:GamePadConst` | wow-api-settings-system | client-system | retail, forever, classic |
| `Data:GameRulesConstants` | wow-api-settings-system | client-system | retail, forever, classic |
| `Data:GarrisonConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:GarrisonShared` | wow-api-misc-systems | client-system | retail, forever |
| `Data:GlyphConstants` | wow-api-talents | client-system | retail, forever, classic |
| `Data:GossipConstants` | wow-api-quests | client-system | retail, forever, classic |
| `Data:GroupFinderConstants` | wow-api-group-lfg | client-system | retail, forever, classic |
| `Data:GuildConstants` | wow-api-guild | client-system | retail, forever, classic |
| `Data:GuildInfoShared` | wow-api-guild | client-system | retail, forever, classic |
| `Data:HouseExteriorConstants` | wow-api-housing | client-system | retail, forever, classic |
| `Data:HousingBlueprintConstants` | wow-api-housing | client-system | retail, forever |
| `Data:HousingCatalogConstants` | wow-api-housing | client-system | retail, forever, classic |
| `Data:HousingDecorShared` | wow-api-housing | client-system | retail, forever, classic |
| `Data:HousingLayoutUITypes` | wow-api-housing | client-system | retail, forever, classic |
| `Data:HousingUIShared` | wow-api-housing | client-system | retail, forever, classic |
| `Data:ImageSharingConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:InputConstants` | wow-api-settings-system | client-system | retail, forever, classic |
| `Data:InstanceRunSaveMgrConstants` | wow-api-encounters | client-system | retail |
| `Data:IntlSharedTypes` | wow-lua-api | client-system | retail, forever |
| `Data:ItemConstants` | wow-api-items-inventory | client-system | retail, forever, classic |
| `Data:ItemConstants_Classic` | wow-api-items-inventory | client-system | classic |
| `Data:ItemConstants_Mainline` | wow-api-items-inventory | client-system | retail, forever |
| `Data:ItemConstants_Shared` | wow-api-items-inventory | client-system | retail, forever, classic |
| `Data:ItemQualities` | wow-api-items-inventory | client-system | retail, forever, classic |
| `Data:ItemShared` | wow-api-items-inventory | client-system | retail, forever, classic |
| `Data:LFGConstants` | wow-api-group-lfg | client-system | retail, forever, classic |
| `Data:LegacyConstants` | wow-api-talents | client-system | retail, forever |
| `Data:LegendaryCraftingTypes` | wow-api-professions | client-system | retail, forever |
| `Data:LevelConstants` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:LocalizationShared` | wow-lua-api | client-system | retail, forever, classic |
| `Data:LogConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:LogicConstants` | wow-lua-api | client-system | retail, forever, classic |
| `Data:LootConstants` | wow-api-items-inventory | client-system | retail, forever, classic |
| `Data:LootConstants_Mainline` | wow-api-items-inventory | client-system | retail, forever |
| `Data:LossOfControlConstants` | wow-api-combat | client-system | retail, forever |
| `Data:LuaCurveObjectConstants` | wow-api-widget | client-system | retail, forever, classic |
| `Data:LuaDurationObjectShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:LuaValuePredicates` | wow-api-lua-environment | client-system | retail, forever |
| `Data:MacroConstants` | wow-macro-commands | client-system | retail, forever |
| `Data:MajorFactionsConstants` | wow-api-reputation | client-system | retail, forever |
| `Data:MapConstants` | wow-api-map-navigation | client-system | retail, forever, classic |
| `Data:MatrixShared` | wow-lua-api | client-system | retail, forever, classic |
| `Data:MinimapConstants` | wow-api-map-navigation | client-system | retail, forever, classic |
| `Data:ModelAnimationShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:MoneyConstants` | wow-api-currency-economy | client-system | retail, forever, classic |
| `Data:MountConstants` | wow-api-collections | client-system | retail, forever, classic |
| `Data:MythicPlusInfoShared` | wow-api-encounters | client-system | retail, forever, classic |
| `Data:NameGenConstants` | wow-api-misc-systems | client-system | retail, forever |
| `Data:NamePlateConstants` | wow-api-map-navigation | client-system | retail, forever, classic |
| `Data:NeighborhoodInitiativesConstants` | wow-api-housing | client-system | retail, forever, classic |
| `Data:NumericRuleFormatterShared` | wow-lua-api | client-system | retail, forever, classic |
| `Data:PVPMgrConstants` | wow-api-pvp | client-system | retail, forever, classic |
| `Data:PartyConstants` | wow-api-group-lfg | client-system | retail, forever, classic |
| `Data:PartyPoseUIConstants` | wow-api-group-lfg | client-system | retail, forever, classic |
| `Data:PerksVendorConstants` | wow-api-currency-economy | client-system | retail, forever, classic |
| `Data:PetBattleConstants` | wow-api-collections | client-system | retail, forever, classic |
| `Data:PetConstants` | wow-api-collections | client-system | retail, forever, classic |
| `Data:PetConstants_Shared` | wow-api-collections | client-system | retail, forever |
| `Data:PetScalingConstants` | wow-api-collections | client-system | retail, forever, classic |
| `Data:PingConstants` | wow-api-social-chat | client-system | retail, forever, classic |
| `Data:PingManagerShared` | wow-api-social-chat | client-system | retail, forever |
| `Data:Player` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:PlayerChoiceConstants` | wow-api-quests | client-system | retail, forever |
| `Data:PlayerDataConstants` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:PlayerHousingConstants` | wow-api-housing | client-system | retail, forever, classic |
| `Data:PlayerInfoShared` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:PlayerInteractionManagerConstants` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:PlayerMentorshipConstants` | wow-api-social-chat | client-system | retail, forever, classic |
| `Data:PowerTypeConstants` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:ProceduralSpawnConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:ProfessionConstants` | wow-api-professions | client-system | retail, forever, classic |
| `Data:ProfessionSpecConstants` | wow-api-professions | client-system | retail, forever |
| `Data:PvPFactionConstants` | wow-api-pvp | client-system | retail, forever, classic |
| `Data:PvpInfoConstants` | wow-api-pvp | client-system | retail, forever, classic |
| `Data:QuestConstants` | wow-api-quests | client-system | retail, forever, classic |
| `Data:QuestConstants_Classic` | wow-api-quests | client-system | classic |
| `Data:QuestConstants_Mainline` | wow-api-quests | client-system | retail, forever |
| `Data:QuestInfoShared` | wow-api-quests | client-system | retail, forever, classic |
| `Data:QuestRewards` | wow-api-quests | client-system | retail, forever, classic |
| `Data:QuestSessionConstants` | wow-api-quests | client-system | retail, forever, classic |
| `Data:QueueSpecific` | wow-api-group-lfg | client-system | retail, forever, classic |
| `Data:RaidMarkerConstants` | wow-api-group-lfg | client-system | retail, forever |
| `Data:RecentAlliesConstants` | wow-api-social-chat | client-system | retail, forever, classic |
| `Data:RecruitAFriendShared` | wow-api-social-chat | client-system | retail, forever, classic |
| `Data:RenownConstants` | wow-api-reputation | client-system | retail, forever, classic |
| `Data:ReportSystemConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:RestrictedActionsConstants` | wow-api-lua-environment | internal-or-restricted | retail, forever, classic |
| `Data:RolodexConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:ScreenLocationConstants` | wow-api-settings-system | client-system | retail, forever, classic |
| `Data:SeasonsConstants` | wow-api-encounters | client-system | retail, forever, classic |
| `Data:SecondsFormatterShared` | wow-lua-api | client-system | retail, forever, classic |
| `Data:SecretAspectConstants` | wow-api-lua-environment | client-system | retail, forever, classic |
| `Data:SecretPredicates` | wow-api-lua-environment | client-system | retail, forever, classic |
| `Data:SecretWrapperConstants` | wow-api-lua-environment | client-system | retail, forever, classic |
| `Data:SharedScriptObjectModelLight` | wow-api-widget | client-system | retail, forever, classic |
| `Data:SharedScriptObjectNamePlateFrame` | wow-api-map-navigation | client-system | retail, forever, classic |
| `Data:SharedScriptObjectUnitPositionFrame` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:SharedTraitsEnums` | wow-api-talents | client-system | retail, forever, classic |
| `Data:SimpleFrameScriptObjectConstants` | wow-api-widget | client-system | retail, forever |
| `Data:SimpleHTMLShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:SimpleStatusBarConstants` | wow-api-widget | client-system | retail, forever, classic |
| `Data:SocialConstants` | wow-api-social-chat | client-system | retail, forever, classic |
| `Data:SoftTargetConstants` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:SoulbindsConstants` | wow-api-talents | client-system | retail, forever |
| `Data:SpecializationConstants` | wow-api-talents | client-system | retail, forever |
| `Data:SpellBookConstants` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Data:SpellConstants` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Data:SpellDiminishConstants` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Data:SpellID` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Data:SpellShared` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Data:SplashScreenConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:SummonConstants` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:SuperTrackManagerShared` | wow-api-map-navigation | client-system | retail, forever |
| `Data:SwingTimer` | wow-api-combat | client-system | retail |
| `Data:TalentAndGlyphConstants` | wow-api-talents | client-system | retail, forever, classic |
| `Data:TalentConstants` | wow-api-talents | client-system | retail, forever, classic |
| `Data:TextureShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:Time` | wow-api-settings-system | client-system | retail, forever, classic |
| `Data:TimedSignalMapShared` | wow-api-lua-environment | client-system | retail, forever |
| `Data:TimerConstants` | wow-api-lua-environment | client-system | retail, forever, classic |
| `Data:TimerunningConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:TooltipConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:TooltipInfoShared` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:TradeSkillUITypes` | wow-api-professions | client-system | retail, forever, classic |
| `Data:TrainerConstants` | wow-api-professions | client-system | retail, forever |
| `Data:TraitConstants` | wow-api-talents | client-system | retail, forever, classic |
| `Data:TransformManipulatorConstants` | wow-api-widget | client-system | retail, forever, classic |
| `Data:TransmogConstants` | wow-api-transmog | client-system | retail, forever, classic |
| `Data:TransmogOutfitConstants` | wow-api-transmog | client-system | retail, forever, classic |
| `Data:TransmogShared` | wow-api-transmog | client-system | retail, forever, classic |
| `Data:UIActionConstants` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Data:UIButtonShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:UICharacterClassConstants` | wow-api-widget | client-system | retail, forever, classic |
| `Data:UIColorShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:UICovenantDisplayInfoConstants` | wow-api-widget | client-system | retail, forever, classic |
| `Data:UIEventToastConstants` | wow-api-widget | client-system | retail, forever, classic |
| `Data:UIFileAssetShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:UIMapPinShared` | wow-api-map-navigation | client-system | retail, forever, classic |
| `Data:UIModelInfoShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:UIShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:UITextureAssetShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:UITextureConstants` | wow-api-widget | client-system | retail, forever, classic |
| `Data:UIWidgetManagerShared` | wow-api-widget | client-system | retail, forever, classic |
| `Data:UiModelSceneConstants` | wow-api-widget | client-system | retail, forever, classic |
| `Data:UiRpcRequestManagerConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:UnitAuraConstants` | wow-api-unit-player | client-system | retail, forever |
| `Data:UnitAuraShared` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:UnitConstants` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:UnitHealPredictionCalculatorShared` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:UnitPredicates` | wow-api-lua-environment | client-system | retail, forever |
| `Data:UnitSexConstants` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:UnitShared` | wow-api-unit-player | client-system | retail, forever, classic |
| `Data:ValidateNameConstants` | wow-lua-api | client-system | retail, forever, classic |
| `Data:VectorShared` | wow-lua-api | client-system | retail, forever, classic |
| `Data:VignetteConstants` | wow-api-map-navigation | client-system | retail, forever, classic |
| `Data:VisualAlertConstants` | wow-api-widget | client-system | retail, forever |
| `Data:WarbandSceneInfoConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:WeatherConstants` | wow-api-misc-systems | client-system | retail, forever |
| `Data:WeeklyRewardsShared` | wow-api-weekly-rewards | client-system | retail, forever, classic |
| `Data:WorldElapsedTimerConstants` | wow-api-settings-system | client-system | retail, forever, classic |
| `Data:WowCSConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Data:WowSurveyConstants` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Global:ArenaTeam` | wow-api-pvp | client-system | classic |
| `Global:BNetOutage` | wow-api-social-chat | client-system | retail, forever, classic |
| `Global:BagIndexConstants` | wow-api-items-inventory | client-system | retail, forever, classic |
| `Global:Build` | wow-api-settings-system | client-system | retail, forever, classic |
| `Global:Camera` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Global:Cinematic` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Global:Client` | wow-api-settings-system | client-system | retail, forever, classic |
| `Global:ConnectionScript` | wow-api-settings-system | client-system | retail, forever, classic |
| `Global:Console` | wow-api-settings-system | client-system | retail, forever, classic |
| `Global:DebugToggle` | wow-api-settings-system | internal-or-restricted | retail, forever, classic |
| `Global:Expansion` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Global:ExpansionInfo` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Global:Font` | wow-api-widget | client-system | retail, forever, classic |
| `Global:FrameScript` | wow-api-widget | client-system | retail, forever, classic |
| `Global:GameCursor` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Global:GameError` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Global:GameUI` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Global:Input` | wow-api-settings-system | client-system | retail, forever, classic |
| `Global:Instance` | wow-api-encounters | client-system | retail, forever, classic |
| `Global:Locale` | wow-lua-api | client-system | retail, forever, classic |
| `Global:Localization` | wow-lua-api | client-system | retail, forever, classic |
| `Global:MirrorTimer` | wow-api-unit-player | client-system | retail, forever, classic |
| `Global:Movie` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Global:Os` | wow-lua-api | client-system | retail, forever, classic |
| `Global:ParentalControls` | wow-api-settings-system | client-system | retail, forever, classic |
| `Global:PerformanceScript` | wow-api-settings-system | client-system | retail, forever, classic |
| `Global:PlayerScript` | wow-api-unit-player | client-system | retail, forever, classic |
| `Global:PvpInfo` | wow-api-pvp | client-system | retail, forever |
| `Global:RaidMarkers` | wow-api-group-lfg | client-system | retail, forever, classic |
| `Global:RestrictedActions` | wow-api-lua-environment | internal-or-restricted | retail, forever, classic |
| `Global:Screen` | wow-api-settings-system | client-system | retail, forever, classic |
| `Global:SlashCommand` | wow-macro-commands | client-system | retail, forever, classic |
| `Global:SpecializationShared` | wow-api-talents | client-system | retail, forever, classic |
| `Global:Streaming` | wow-api-settings-system | client-system | retail, forever, classic |
| `Global:SystemTime` | wow-api-settings-system | client-system | retail, forever, classic |
| `Global:TargetScript` | wow-api-unit-player | client-system | retail, forever, classic |
| `Global:Threat` | wow-api-combat | client-system | retail, forever, classic |
| `Global:Title` | wow-api-unit-player | client-system | retail, forever, classic |
| `Global:Totem` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Global:URL` | wow-api-misc-systems | client-system | retail, forever, classic |
| `Global:Unit` | wow-api-unit-player | client-system | retail, forever, classic |
| `Global:UnitRole` | wow-api-unit-player | client-system | retail, forever, classic |
| `Global:ZoneScript` | wow-api-map-navigation | client-system | retail, forever, classic |
| `Object:AbbreviateConfigAPI` | wow-lua-api | client-system | retail, forever, classic |
| `Object:AbbreviatedNumberFormatterAPI` | wow-lua-api | client-system | retail, forever, classic |
| `Object:DurationTextBindingObjectAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPIArchaeologyDigSiteFrame` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPIBlob` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPICharacterModelBase` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPICinematicModel` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPICooldown` | wow-api-spells-abilities | client-system | retail, forever, classic |
| `Object:FrameAPIDressUpModel` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPIFogOfWarFrame` | wow-api-map-navigation | client-system | retail, forever, classic |
| `Object:FrameAPIModelSceneFrame` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPIModelSceneFrameActor` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPIModelSceneFrameActorBase` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPINamePlate` | wow-api-map-navigation | client-system | retail, forever, classic |
| `Object:FrameAPIQuestPOI` | wow-api-quests | client-system | retail, forever, classic |
| `Object:FrameAPIScenarioPOI` | wow-api-encounters | client-system | retail, forever, classic |
| `Object:FrameAPISimpleCheckout` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPITabardModel` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPITabardModelBase` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPITooltip` | wow-api-widget | client-system | retail, forever, classic |
| `Object:FrameAPIUnitPositionFrame` | wow-api-unit-player | client-system | retail, forever, classic |
| `Object:HousingCatalogSearcherAPI` | wow-api-housing | client-system | retail, forever, classic |
| `Object:HousingFixturePointFrameAPI` | wow-api-housing | client-system | retail, forever, classic |
| `Object:HousingLayoutPinFrameAPI` | wow-api-housing | client-system | retail, forever, classic |
| `Object:LuaColorCurveObjectAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:LuaCurveObjectAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:LuaCurveObjectBaseAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:LuaDurationClockObjectAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:LuaDurationManualClockAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:LuaDurationObjectAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:LuaLocaleContextAPI` | wow-lua-api | client-system | retail, forever |
| `Object:MinimapFrameAPI` | wow-api-map-navigation | client-system | retail, forever, classic |
| `Object:NumericFormatterAPI` | wow-lua-api | client-system | retail, forever, classic |
| `Object:NumericRuleFormatterAPI` | wow-lua-api | client-system | retail, forever, classic |
| `Object:PingPinFrameAPI` | wow-api-social-chat | client-system | retail, forever, classic |
| `Object:SecondsFormatterAPI` | wow-lua-api | client-system | retail, forever, classic |
| `Object:SimpleAnimAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleAnimAlphaAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleAnimFlipBookAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleAnimGroupAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleAnimPathAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleAnimRadialProgressAPI` | wow-api-widget | client-system | retail, forever |
| `Object:SimpleAnimRotationAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleAnimScaleAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleAnimScaleLineAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleAnimTextureCoordTranslationAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleAnimTranslationAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleAnimTranslationLineAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleAnimVertexColorAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleAnimatableObjectAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleBrowserAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleButtonAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleCheckboxAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleColorSelectAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleControlPointAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleEditBoxAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleFontAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleFontStringAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleFrameAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleFrameScriptObjectAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleHTMLAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleLineAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleMapSceneAPI` | wow-api-map-navigation | client-system | retail, forever |
| `Object:SimpleMaskTextureAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleMessageFrameAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleModelAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleModelFFXAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleMovieAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleObjectAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleOffScreenFrameAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleRegionAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleScriptRegionAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleScriptRegionResizingAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleScrollFrameAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleSliderAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleStatusBarAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleTextureAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleTextureBaseAPI` | wow-api-widget | client-system | retail, forever, classic |
| `Object:SimpleVectorGraphicsAPI` | wow-api-widget | client-system | retail, forever |
| `Object:TimedSignalMapAPI` | wow-api-lua-environment | client-system | retail, forever |
| `Object:UnitHealPredictionCalculatorAPI` | wow-api-unit-player | client-system | retail, forever, classic |
| `math` | wow-lua-api | client-system | retail, forever |
| `string` | wow-lua-api | client-system | retail, forever, classic |
| `table` | wow-lua-api | client-system | retail, forever, classic |
