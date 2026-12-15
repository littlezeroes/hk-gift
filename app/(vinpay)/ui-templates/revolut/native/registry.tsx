"use client"

/* Registry duy nhất cho UI đã dựng. Browser chỉ liệt kê màn có trong registry này. */

import type { ReactNode } from "react"
import { DetailDeclinedStruck, DetailRecurringBuy, DetailTopupCompleted } from "./screens/detail"
import { EmptyNothingSpent } from "./screens/empty"
import { SettingsAccountGrouped, SettingsAccountVerify, SettingsCardCustomise, SettingsCardLimit, SettingsInvestSections, SettingsPrivacyToggles } from "./screens/settings"
import { HomeAddMoneyUpi, InvestTabIntro, RevPointsTab, SelectPlan, SpareChangeSlider } from "./screens/sixtyfps"
import { BuyOrderFilled, BuyOrderMinError, BuyOrderZero, CompareAssetsSearch, CompareAssetsSelected, LearnLessonReader, RoboAdvisorOverview, StatementCustom, StatementMonth, TradeCryptoList } from "./screens/more"
import { AnalyticsOverview, ChartCompareMulti, ChartFullscreenCandles, CommodityDetailGold, CryptoAssetDetailCandles, CryptoPortfolioTotal, PortfolioAllocationTabs, PortfolioPerformanceLine, StockFinancialsBars, StockOverviewEvents } from "./screens/chart"
import { AccountDetailsCopyRows, ConfirmSheetPayee, DetailTransferInProgress, EmptyChallengesToast, EmptyNoTransactionCard, EmptyPocketsCta, EmptyProfileTabs, EmptySpentPeriod, InvestEmptyStart, OrderTypesSheet, ProfileMenuSheet, RecurringOrderEditSheet, ReviewTransferFull, ReviewTransferScrolled, SuccessSheetFunded, SuccessSheetMarkedPaid } from "./screens/misc"
import { AddMoneyKeypad, MoveMoneyExceedsBalance, MoveMoneyFxDark, MoveMoneyFxLight, MoveMoneyScheduled, NewPaymentSheet, RequestMoneyNote, ScanQrPay, SendAmountKeypadEmpty, SendAmountKeypadFilled, WhoToPayIndex } from "./screens/payment"
import { CryptoTabFeatures, HomeAuroraShopping, HomeBlueAccounts, HomeBlueAllAccounts, HomeBlueUsd, HomeBlueZeroProducts, HomeCardsTotalWealth, HomePurpleAutomations, HomePurpleAvailable, HomePurpleKidPromo, HomeWidgetsChallenges, HomeWidgetsWatchlist, HomeWidgetsWealth, InvestCorporateEvents, InvestTabPopular, RoboAdvisorDetail } from "./screens/home"

export const built: Record<string, ReactNode> = {
  "settings-account-grouped": <SettingsAccountGrouped />,
  "settings-account-verify": <SettingsAccountVerify />,
  "settings-privacy-toggles": <SettingsPrivacyToggles />,
  "settings-card-customise": <SettingsCardCustomise />,
  "settings-card-limit": <SettingsCardLimit />,
  "settings-invest-sections": <SettingsInvestSections />,
  "detail-topup-completed": <DetailTopupCompleted />,
  "detail-declined-struck": <DetailDeclinedStruck />,
  "detail-recurring-buy": <DetailRecurringBuy />,
  "empty-nothing-spent": <EmptyNothingSpent />,
  "select-plan": <SelectPlan />,
  "spare-change-slider": <SpareChangeSlider />,
  "home-add-money-upi": <HomeAddMoneyUpi />,
  "revpoints-tab": <RevPointsTab />,
  "invest-tab-intro": <InvestTabIntro />,

  "home-blue-accounts": <HomeBlueAccounts />,
  "home-blue-zero-products": <HomeBlueZeroProducts />,
  "home-blue-usd": <HomeBlueUsd />,
  "home-blue-all-accounts": <HomeBlueAllAccounts />,
  "home-aurora-shopping": <HomeAuroraShopping />,
  "home-purple-available": <HomePurpleAvailable />,
  "home-purple-automations": <HomePurpleAutomations />,
  "home-purple-kid-promo": <HomePurpleKidPromo />,
  "home-widgets-wealth": <HomeWidgetsWealth />,
  "home-widgets-challenges": <HomeWidgetsChallenges />,
  "home-widgets-watchlist": <HomeWidgetsWatchlist />,
  "home-cards-total-wealth": <HomeCardsTotalWealth />,
  "crypto-tab-features": <CryptoTabFeatures />,
  "invest-tab-popular": <InvestTabPopular />,
  "invest-corporate-events": <InvestCorporateEvents />,
  "robo-advisor-detail": <RoboAdvisorDetail />,

  "request-money-note": <RequestMoneyNote />,
  "send-amount-keypad-empty": <SendAmountKeypadEmpty />,
  "send-amount-keypad-filled": <SendAmountKeypadFilled />,
  "who-to-pay-index": <WhoToPayIndex />,
  "new-payment-sheet": <NewPaymentSheet />,
  "scan-qr-pay": <ScanQrPay />,
  "move-money-fx-dark": <MoveMoneyFxDark />,
  "move-money-fx-light": <MoveMoneyFxLight />,
  "move-money-exceeds-balance": <MoveMoneyExceedsBalance />,
  "move-money-scheduled": <MoveMoneyScheduled />,
  "add-money-keypad": <AddMoneyKeypad />,

  "empty-no-transaction-card": <EmptyNoTransactionCard />,
  "empty-challenges-toast": <EmptyChallengesToast />,
  "empty-spent-period": <EmptySpentPeriod />,
  "empty-pockets-cta": <EmptyPocketsCta />,
  "empty-profile-tabs": <EmptyProfileTabs />,
  "invest-empty-start": <InvestEmptyStart />,

  "confirm-sheet-payee": <ConfirmSheetPayee />,
  "success-sheet-funded": <SuccessSheetFunded />,
  "success-sheet-marked-paid": <SuccessSheetMarkedPaid />,
  "recurring-order-edit-sheet": <RecurringOrderEditSheet />,
  "order-types-sheet": <OrderTypesSheet />,

  "detail-transfer-in-progress": <DetailTransferInProgress />,
  "review-transfer-full": <ReviewTransferFull />,
  "review-transfer-scrolled": <ReviewTransferScrolled />,

  "profile-menu-sheet": <ProfileMenuSheet />,
  "account-details-copy-rows": <AccountDetailsCopyRows />,

  "crypto-asset-detail-candles": <CryptoAssetDetailCandles />,
  "commodity-detail-gold": <CommodityDetailGold />,
  "crypto-portfolio-total": <CryptoPortfolioTotal />,
  "portfolio-performance-line": <PortfolioPerformanceLine />,
  "portfolio-allocation-tabs": <PortfolioAllocationTabs />,
  "stock-overview-events": <StockOverviewEvents />,
  "stock-financials-bars": <StockFinancialsBars />,
  "chart-fullscreen-candles": <ChartFullscreenCandles />,
  "chart-compare-multi": <ChartCompareMulti />,
  "analytics-overview": <AnalyticsOverview />,

  "statement-custom": <StatementCustom />,
  "statement-month": <StatementMonth />,
  "buy-order-zero": <BuyOrderZero />,
  "buy-order-filled": <BuyOrderFilled />,
  "buy-order-min-error": <BuyOrderMinError />,
  "trade-crypto-list": <TradeCryptoList />,
  "compare-assets-search": <CompareAssetsSearch />,
  "compare-assets-selected": <CompareAssetsSelected />,
  "learn-lesson-reader": <LearnLessonReader />,
  "robo-advisor-overview": <RoboAdvisorOverview />,
}
