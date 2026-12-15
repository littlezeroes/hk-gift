"use client"

/* Pattern "settings" — grouped list. Chữ chép nguyên từ ảnh gốc Mobbin. */

import { GAsteriskCircle, GBank, GChat, GDollarCircle, GDoc, GEye, GEyeSlash, GFaceId, GFlagSG, GGauge, GHeartBroken, GInfoCircle, GLayers, GNoSign, GPasskey, GPencil, GPerson, GPhoto, GRefresh, GSearch, GTrash, GUnlock, GUsers } from "../glyphs"
import { Body, Card, Frame, Indicator, LargeTitle, Nav, Row, Section, Stack, StatusBar } from "../kit"

const I = { size: 24 } as const

/* bfe291d7 · Account — 3 nhóm + 1 nhóm huỷ */
export function SettingsAccountGrouped() {
  return <Frame>
    <StatusBar />
    <Nav />
    <LargeTitle>Account</LargeTitle>
    <Stack>
      <Card>
        <Row icon={<GPerson {...I} />} title="Personal details" />
        <Row icon={<GBank {...I} />} title="Account details" />
      </Card>
      <Card>
        <Row icon={<GAsteriskCircle {...I} />} title="Change passcode" />
        <Row icon={<GPasskey {...I} />} title="Passkeys" />
        <Row icon={<GEye {...I} />} title="Privacy" />
      </Card>
      <Card>
        <Row icon={<GDoc {...I} />} title="Privacy policy" />
        <Row icon={<GInfoCircle {...I} />} title="Terms & conditions" />
      </Card>
      <Card>
        <Row icon={<GHeartBroken {...I} />} title="Close account" danger />
      </Card>
    </Stack>
    <div style={{ flex: 1 }} />
    <Indicator />
  </Frame>
}

/* 00c35f86 · Account — biến thể có dòng phụ đỏ "Verify your email" */
export function SettingsAccountVerify() {
  return <Frame>
    <StatusBar />
    <Nav />
    <LargeTitle>Account</LargeTitle>
    <Stack>
      <Card>
        <Row icon={<GPerson {...I} />} title="Personal details" sub={<span className="rev-danger">Verify your email</span>} />
        <Row icon={<GBank {...I} />} title="Account details" />
      </Card>
      <Card>
        <Row icon={<GAsteriskCircle {...I} />} title="Change passcode" />
        <Row icon={<GPasskey {...I} />} title="Passkeys" />
        <Row icon={<GEye {...I} />} title="Privacy" />
      </Card>
      <Card>
        <Row icon={<GDoc {...I} />} title="Privacy policy" />
        <Row icon={<GInfoCircle {...I} />} title="Terms & conditions" />
      </Card>
      <Card>
        <Row icon={<GHeartBroken {...I} />} title="Close account" danger />
      </Card>
    </Stack>
    <div style={{ flex: 1 }} />
    <Indicator />
  </Frame>
}

/* 7e736a5c · Privacy — toggle list, mô tả 2–3 dòng dưới mỗi hàng */
export function SettingsPrivacyToggles() {
  return <Frame>
    <StatusBar />
    <Nav />
    <LargeTitle>Privacy</LargeTitle>
    <Stack>
      <Card>
        <Row icon={<GEyeSlash {...I} />} title="Hide balances with a flip gesture" sub="Flip your device screen down to quickly hide and show balances" toggle />
      </Card>
      <Card>
        <Row icon={<GSearch {...I} />} title="Make me discoverable" sub="By phone number (contacts only) and Revtag" />
        <Row icon={<GChat {...I} />} title="Messaging with friends" sub="You can receive and send messages with other Revolut customers" toggle />
        <Row icon={<GUsers {...I} />} title="Allow others to add me to groups" sub="Let other Revolut customers add me to groups" toggle />
        <Row icon={<GPhoto {...I} />} title="Show full name and picture" sub="Share my full name and photo with other Revolut customers when they search your Revtag, phone number or e-mail" toggle />
        <Row icon={<GPerson {...I} />} title="Social media & advertising platforms" toggle={false} />
      </Card>
    </Stack>
    <div style={{ flex: 1 }} />
    <Indicator />
  </Frame>
}

/* 557bd71e · Settings (thẻ ảo) — nhãn nhóm 20px nằm ngoài thẻ */
export function SettingsCardCustomise() {
  return <Frame>
    <StatusBar />
    <Nav />
    <LargeTitle tight>Settings</LargeTitle>
    <Section>Spend from</Section>
    <Stack>
      <Card>
        <Row icon={<GFlagSG />} title="Singapore Dollar" sub="Spends from SGD account only" />
      </Card>
    </Stack>
    <Section>Customise</Section>
    <Stack>
      <Card>
        <Row icon={<GPencil {...I} />} title="Label card" sub="Add a custom name (optional)" />
      </Card>
    </Stack>
    <Section>CVV</Section>
    <Stack>
      <Card>
        <Row icon={<GUnlock {...I} />} title="Unblock CVV" sub="Use after exceeding 3 tries" />
      </Card>
      <Card>
        <Row icon={<GRefresh {...I} />} title="Regenerate details" sub="Renew your card details instantly" />
        <Row icon={<GEyeSlash {...I} />} title="Remove card" sub="Removes this card from your list" danger />
      </Card>
    </Stack>
    <div style={{ flex: 1 }} />
    <Indicator />
  </Frame>
}

/* 884baeb2 · Settings — biến thể có nhóm Limit, hàng cuối "Terminate card" */
export function SettingsCardLimit() {
  return <Frame>
    <StatusBar />
    <Nav />
    <LargeTitle tight>Settings</LargeTitle>
    <Section>Spend from</Section>
    <Stack>
      <Card>
        <Row icon={<GDollarCircle {...I} />} title="All cash accounts" sub="Automatically picks the best currency account to charge" />
      </Card>
    </Stack>
    <Section>Limit</Section>
    <Stack>
      <Card>
        <Row icon={<GGauge {...I} />} title="Spending limit" sub="Set monthly spending amount" />
      </Card>
    </Stack>
    <Section>Customise</Section>
    <Stack>
      <Card>
        <Row icon={<GPencil {...I} />} title="Label card" sub="Card name is ‘Subscription’" />
      </Card>
    </Stack>
    <Section>CVV</Section>
    <Stack>
      <Card>
        <Row icon={<GUnlock {...I} />} title="Unblock CVV" sub="Use after exceeding 3 tries" />
      </Card>
      <Card>
        <Row icon={<GTrash {...I} />} title="Terminate card" danger />
      </Card>
    </Stack>
    <div style={{ flex: 1 }} />
    <Indicator />
  </Frame>
}

/* 8e0fc660 · Settings (đầu tư) — X đóng, hàng huỷ KHÔNG icon, chữ đỏ */
export function SettingsInvestSections() {
  return <Frame>
    <StatusBar />
    <Nav close />
    <Body>
    <LargeTitle tight>Settings</LargeTitle>
    <Section>General</Section>
    <Stack>
      <Card>
        <Row icon={<GDollarCircle {...I} />} title="Display currency" sub="SGD" />
        <Row icon={<GFaceId {...I} />} title="Wealth protection" sub="Require selfie verification for withdrawing uninvested funds or selling commodities" />
      </Card>
    </Stack>
    <Section>Stocks</Section>
    <Stack>
      <Card>
        <Row icon={<GNoSign {...I} />} title="Buy order block" sub={<>Blocks you from placing new buy orders. <span className="rev-link">Learn more</span></>} toggle={false} />
      </Card>
      <Card>
        <Row title="Close stocks account" danger />
      </Card>
    </Stack>
    <Section>Robo-Advisor</Section>
    <Stack>
      <Card>
        <Row icon={<GLayers {...I} />} title="Edit portfolio" sub="Change the portfolio template to adjust the risk of your portfolios" />
      </Card>
      <Card>
        <Row title="Close Robo-Advisor account" danger />
      </Card>
    </Stack>
    </Body>
    <Indicator />
  </Frame>
}
