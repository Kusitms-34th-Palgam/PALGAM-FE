import { ActionMenuItemShowcase } from '@/widgets/playground/ActionMenuItemShowcase';
import { BadgeDotShowcase } from '@/widgets/playground/BadgeDotShowcase';
import { BadgeNumberShowcase } from '@/widgets/playground/BadgeNumberShowcase';
import { BadgeShowcase } from '@/widgets/playground/BadgeShowcase';
import { BarItemShowcase } from '@/widgets/playground/BarItemShowcase';
import { BlockShowcase } from '@/widgets/playground/BlockShowcase';
import { BookmarkRightSidebarShowcase } from '@/widgets/playground/BookmarkRightSidebarShowcase';
import { BottomBarShowcase } from '@/widgets/playground/BottomBarShowcase';
import { BottombatItemShowcase } from '@/widgets/playground/BottombatItemShowcase';
import { CategoryHeatmapShowcase } from '@/widgets/playground/CategoryHeatmapShowcase';
import { CheckboxGroupShowcase } from '@/widgets/playground/CheckboxGroupShowcase';
import { CheckboxShowcase } from '@/widgets/playground/CheckboxShowcase';
import { ChipButtonShowcase } from '@/widgets/playground/ChipButtonShowcase';
import { ComponentBookmarkListShowcase } from '@/widgets/playground/ComponentBookmarkListShowcase';
import { ComponentListShowcase } from '@/widgets/playground/ComponentListShowcase';
import { CommentCardShowcase } from '@/widgets/playground/CommentCardShowcase';
import { CommentCardRightSidebarShowcase } from '@/widgets/playground/CommentCardRightSidebarShowcase';
import { CommentFieldShowcase } from '@/widgets/playground/CommentFieldShowcase';
import { CumulativeTrendShowcase } from '@/widgets/playground/CumulativeTrendShowcase';
import { DialogShowcase } from '@/widgets/playground/DialogShowcase';
import { FilterBarShowcase } from '@/widgets/playground/FilterBarShowcase';
import { FilterChipShowcase } from '@/widgets/playground/FilterChipShowcase';
import { FilterItemShowcase } from '@/widgets/playground/FilterItemShowcase';
import { HeatmapItemShowcase } from '@/widgets/playground/HeatmapItemShowcase';
import { HoverInformationShowcase } from '@/widgets/playground/HoverInformationShowcase';
import { IconButtonShowcase } from '@/widgets/playground/IconButtonShowcase';
import { InfoBarShowcase } from '@/widgets/playground/InfoBarShowcase';
import { InformationRightSidebarShowcase } from '@/widgets/playground/InformationRightSidebarShowcase';
import { MenuItemShowcase } from '@/widgets/playground/MenuItemShowcase';
import { MenuTriggerShowcase } from '@/widgets/playground/MenuTriggerShowcase';
import { MetricCardShowcase } from '@/widgets/playground/MetricCardShowcase';
import { MiniBarShowcase } from '@/widgets/playground/MiniBarShowcase';
import { ModalCommentShowcase } from '@/widgets/playground/ModalCommentShowcase';
import { MyProfilePopoverMainShowcase } from '@/widgets/playground/MyProfilePopoverMainShowcase';
import { MyProfilePopoverSubMenuShowcase } from '@/widgets/playground/MyProfilePopoverSubMenuShowcase';
import { NavItemShowcase } from '@/widgets/playground/NavItemShowcase';
import { NextButtonShowcase } from '@/widgets/playground/NextButtonShowcase';
import { OptionItemShowcase } from '@/widgets/playground/OptionItemShowcase';
import { PagenationItemShowcase } from '@/widgets/playground/PagenationItemShowcase';
import { PlaygroundSection } from '@/widgets/playground/PlaygroundSection';
import { PositioningMapLeftSidebarShowcase } from '@/widgets/playground/PositioningMapLeftSidebarShowcase';
import { PositioningMapShowcase } from '@/widgets/playground/PositioningMapShowcase';
import { UserAvatarShowcase } from '@/widgets/playground/UserAvatarShowcase';
import { RadioButtonShowcase } from '@/widgets/playground/RadioButtonShowcase';
import { RadioGroupShowcase } from '@/widgets/playground/RadioGroupShowcase';
import { RankChangeShowcase } from '@/widgets/playground/RankChangeShowcase';
import { RankingBarItemShowcase } from '@/widgets/playground/RankingBarItemShowcase';
import { RankingListItemShowcase } from '@/widgets/playground/RankingListItemShowcase';
import { SeedWatchListShowcase } from '@/widgets/playground/SeedWatchListShowcase';
import { SegmentedControlShowcase } from '@/widgets/playground/SegmentedControlShowcase';
import { SegmentItemShowcase } from '@/widgets/playground/SegmentItemShowcase';
import { SelectedItemCardShowcase } from '@/widgets/playground/SelectedItemCardShowcase';
import { SideFilterShowcase } from '@/widgets/playground/SideFilterShowcase';
import { SingleBadgeShowcase } from '@/widgets/playground/SingleBadgeShowcase';
import { SolidButtonShowcase } from '@/widgets/playground/SolidButtonShowcase';
import { TextButtonShowcase } from '@/widgets/playground/TextButtonShowcase';
import { TextFieldShowcase } from '@/widgets/playground/TextFieldShowcase';
import { TextLinkShowcase } from '@/widgets/playground/TextLinkShowcase';
import { TextareaShowcase } from '@/widgets/playground/TextareaShowcase';
import { ToastShowcase } from '@/widgets/playground/ToastShowcase';
import { ToggleButtonShowcase } from '@/widgets/playground/ToggleButtonShowcase';
import { TopRankingShowcase } from '@/widgets/playground/TopRankingShowcase';
import { TrendScoreDistributionShowcase } from '@/widgets/playground/TrendScoreDistributionShowcase';
import { ViewCardShowcase } from '@/widgets/playground/ViewCardShowcase';
import { ViewCardRightSidebarShowcase } from '@/widgets/playground/ViewCardRightSidebarShowcase';
import { WeeklyInsightShowcase } from '@/widgets/playground/WeeklyInsightShowcase';
import { WeeklySummaryShowcase } from '@/widgets/playground/WeeklySummaryShowcase';

export function PlaygroundPage() {
  return (
    <div className="flex flex-col gap-8 p-8">
      <h1 className="text-title-1 font-bold">Component Playground</h1>
      <PlaygroundSection title="RadioButton">
        <RadioButtonShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="RadioGroup">
        <RadioGroupShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="Checkbox">
        <CheckboxShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="CheckboxGroup">
        <CheckboxGroupShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="FilterChip">
        <FilterChipShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="FilterBar">
        <FilterBarShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="SelectedItemCard">
        <SelectedItemCardShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="ChipButton">
        <ChipButtonShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="FilterItem">
        <FilterItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="OptionItem">
        <OptionItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="SideFilter">
        <SideFilterShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="Toast">
        <ToastShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="SolidButton">
        <SolidButtonShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="TextButton">
        <TextButtonShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="ToggleButton">
        <ToggleButtonShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="BadgeDot">
        <BadgeDotShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="Badge">
        <BadgeShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="BadgeNumber">
        <BadgeNumberShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="Block">
        <BlockShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="SingleBadge">
        <SingleBadgeShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="UserAvatar">
        <UserAvatarShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="NavItem">
        <NavItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="ActionMenuItem">
        <ActionMenuItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="MyProfilePopoverMain">
        <MyProfilePopoverMainShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="MyProfilePopoverSubMenu">
        <MyProfilePopoverSubMenuShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="TextField">
        <TextFieldShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="Textarea">
        <TextareaShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="SegmentItem">
        <SegmentItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="SegmentedControl">
        <SegmentedControlShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="PagenationItem">
        <PagenationItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="BottombatItem">
        <BottombatItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="BottomBar">
        <BottomBarShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="CommentField">
        <CommentFieldShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="CommentCard">
        <CommentCardShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="ModalComment">
        <ModalCommentShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="CommentCardRightSidebar">
        <CommentCardRightSidebarShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="InfoBar">
        <InfoBarShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="HoverInformation">
        <HoverInformationShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="Dialog">
        <DialogShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="IconButton">
        <IconButtonShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="NextButton">
        <NextButtonShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="TextLink">
        <TextLinkShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="ComponentBookmarkList">
        <ComponentBookmarkListShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="ComponentList">
        <ComponentListShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="PositioningMap">
        <PositioningMapShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="PositioningMapLeftSidebar">
        <PositioningMapLeftSidebarShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="InformationRightSidebar">
        <InformationRightSidebarShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="BookmarkRightSidebar">
        <BookmarkRightSidebarShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="MiniBar">
        <MiniBarShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="BarItem">
        <BarItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="ViewCard">
        <ViewCardShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="ViewCardRightSidebar">
        <ViewCardRightSidebarShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="RankChange">
        <RankChangeShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="RankingListItem">
        <RankingListItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="RankingBarItem">
        <RankingBarItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="TopRanking">
        <TopRankingShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="MetricCard">
        <MetricCardShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="MenuItem">
        <MenuItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="MenuTrigger">
        <MenuTriggerShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="HeatmapItem">
        <HeatmapItemShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="WeeklyInsight">
        <WeeklyInsightShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="TrendScoreDistribution">
        <TrendScoreDistributionShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="WeeklySummary">
        <WeeklySummaryShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="CumulativeTrend">
        <CumulativeTrendShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="SeedWatchList">
        <SeedWatchListShowcase />
      </PlaygroundSection>
      <PlaygroundSection title="CategoryHeatmap">
        <CategoryHeatmapShowcase />
      </PlaygroundSection>
    </div>
  );
}
