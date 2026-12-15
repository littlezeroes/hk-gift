"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@vinclub/components/ui/button";
import { Checkbox } from "@vinclub/components/ui/checkbox";
import { FeedbackState } from "@vinclub/components/ui/feedback-state";
import { Header } from "@vinclub/components/ui/header";
import { Radio } from "@vinclub/components/ui/radio";
import { TextArea } from "@vinclub/components/ui/text-area";
import { TextField } from "@vinclub/components/ui/text-field";
import { CheckCircle2, LoaderCircle } from "./icons";
import { BackButton, InfoRows, Screen, Section, StateArt } from "./ui";
import "./flow.css";
import "./register.css";

/* Giai đoạn 1 (PRD-MKP-04 EP_BREG, PRD-MKP-05 EP_CREG): khách gửi yêu cầu đăng ký qua form thu lead của Loyalty VX.
   Không có khung giờ, trạng thái hay thông báo. Danh sách dự án, mẫu xe, showroom là dữ liệu mẫu do vận hành nhập vào form.
   Bản demo: yêu cầu không được gửi đi đâu. */
export type RegisterKind = "home" | "car";

const FORMS = {
  home: {
    title: "Đăng ký xem nhà mẫu",
    intro: "Để lại thông tin, VinClub sẽ liên hệ để sắp xếp buổi xem nhà mẫu.",
    choiceLabel: "Dự án quan tâm",
    choices: ["Vinhomes Ocean Park 3 · Đảo Ngọc", "Vinhomes Royal Island", "Vinhomes Global Gate"],
    dateLabel: "Ngày xem mong muốn",
    dateError: "Vui lòng chọn ngày xem",
  },
  car: {
    title: "Đăng ký lái thử",
    intro: "Để lại thông tin, VinClub sẽ liên hệ để sắp xếp buổi lái thử.",
    choiceLabel: "Mẫu xe quan tâm",
    choices: ["VF 3", "VF 5", "VF 6"],
    dateLabel: "Ngày lái thử mong muốn",
    dateError: "Vui lòng chọn ngày lái thử",
  },
} as const;
const SHOWROOMS = ["VinFast Long Biên", "VinFast Phạm Văn Đồng", "VinFast Thảo Điền"];
/* Hồ sơ mẫu của tài khoản demo; khách sửa được trước khi gửi. */
const PROFILE = { name: "Nguyễn Văn An", phone: "0912 345 678", email: "an.nguyen@gmail.com" };
const phoneOk = (v: string) => /^(0|\+84)\d{9}$/.test(v.replace(/[\s.]/g, ""));
const emailOk = (v: string) => v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

/* Lựa chọn trong form = danh sách radio trên bề mặt --secondary (bo 14), cả dòng chạm được. Thay chip xếp chồng khi tên dài. */
function Choices({ label, options, value, onChange, error }: { label: string; options: readonly string[]; value: string; onChange: (v: string) => void; error?: string }) {
  const id = `xg-${label.replace(/\s+/g, "-")}`;
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const radios = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]'));
    const current = radios.indexOf(e.target as HTMLButtonElement);
    if (current < 0 || !["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const next = (current + (["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1) + radios.length) % radios.length;
    radios[next]?.focus(); onChange(options[next]);
  };
  return <div className="xg-field">
    <p className="xg-label" id={id}>{label} *</p>
    <div className="xg-options" role="radiogroup" aria-labelledby={id} aria-invalid={!!error} data-error={error ? "" : undefined} onKeyDown={onKey}>
      {options.map(option => <label key={option} className="xg-option" data-on={value === option ? "" : undefined}>
        <span>{option}</span>
        <Radio checked={value === option} onChange={() => onChange(option)} aria-label={option} />
      </label>)}
    </div>
    {error && <p className="xg-error" role="alert">{error}</p>}
  </div>;
}

/** Draft deep link ?shop=register:<kind>:invalid|sending|sent — mở thẳng một trạng thái của form (dữ liệu mẫu). */
export type RegisterPreset = "invalid" | "sending" | "sent";
const presetDate = () => { const d = new Date(); d.setDate(d.getDate() + 3); return d.toISOString().slice(0, 10); };

export function RegisterForm({ kind, onBack, unavailable = false, preset, defaultChoice, choices, doneLabel }: { kind: RegisterKind; onBack: () => void; unavailable?: boolean; preset?: RegisterPreset; defaultChoice?: string; choices?: string[]; doneLabel?: string }) {
  const form = FORMS[kind];
  const filled = preset === "sending" || preset === "sent";
  const [name, setName] = useState(preset === "invalid" ? "" : PROFILE.name);
  const [phone, setPhone] = useState(preset === "invalid" ? "" : PROFILE.phone);
  const [email, setEmail] = useState(PROFILE.email);
  const [choice, setChoice] = useState<string>(defaultChoice ?? (filled ? form.choices[0] : ""));
  const [date, setDate] = useState(filled ? presetDate : "");
  const [showroom, setShowroom] = useState(filled && kind === "car" ? SHOWROOMS[0] : "");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(!!preset);
  const [tried, setTried] = useState(preset === "invalid");
  const [sending, setSending] = useState(filled);
  const [sent, setSent] = useState(preset === "sent");
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => { document.querySelector(".vk-scroll")?.scrollTo({ top: 0 }); }, [sent]);

  const errors = {
    name: name.trim() ? "" : "Vui lòng nhập họ và tên",
    phone: phoneOk(phone) ? "" : "Số điện thoại không hợp lệ",
    email: emailOk(email) ? "" : "Email không hợp lệ",
    choice: choice ? "" : `Vui lòng chọn ${form.choiceLabel.toLowerCase()}`,
    date: date ? "" : form.dateError,
    showroom: kind === "car" && !showroom ? "Vui lòng chọn showroom" : "",
  };
  const invalid = Object.values(errors).some(Boolean);
  const show = (key: keyof typeof errors) => (tried && errors[key]) || undefined;
  const submit = () => {
    if (sending) return;
    setTried(true);
    if (invalid) { top.current?.querySelector<HTMLElement>('[aria-invalid="true"], [role="alert"]')?.scrollIntoView({ block: "center" }); return; }
    setSending(true);
    window.setTimeout(() => { setSending(false); setSent(true); }, 600);
  };
  const today = new Date().toISOString().slice(0, 10);

  /* Header màn con: back x=22 + large title 24/32 (cùng hệ tiêu đề Hub), không dòng mô tả (rà chéo 2026-11-12 §7; câu intro PO giữ trong FORMS, xem báo cáo). */
  const head = () => <Header variant="large-title" largeTitle={form.title} showStatusBar={false}
    className="xg-head" leading={<BackButton onBack={onBack} />} />;
  const fmtDay = (iso: string) => iso ? iso.split("-").reverse().join("/") : "";

  if (unavailable) return <Screen title={form.title} onBack={onBack} inline header={head()}>
    <div className="xg-light xg-result">
      <FeedbackState icon={<StateArt name={kind} />} title="Form hiện không khả dụng" description="Vui lòng quay lại sau." actionLabel="Về Mua sắm" actionProps={{ onClick: onBack }} />
    </div>
  </Screen>;

  /* Kết quả theo pattern Draft: dấu trạng thái + tiêu đề + mô tả, rồi tóm tắt yêu cầu vừa gửi, CTA đáy cố định. */
  if (sent) return <Screen title={form.title} onBack={onBack} inline header={head()}
    footer={<Button variant="primary" size="48" className="w-full" onClick={onBack}>{doneLabel ?? "Về Mua sắm"}</Button>}>
    <div className="xg-light xg-result" role="status">
      <FeedbackState icon={<span className="xg-mark" data-tone="success"><CheckCircle2 size={28} /></span>} title="Đã gửi yêu cầu đăng ký"
        description="VinClub sẽ liên hệ với bạn qua số điện thoại đã để lại. Bản demo: yêu cầu chưa được gửi tới hệ thống thật." />
      {/* Tóm tắt yêu cầu = dòng biên lai Core Wallet dùng chung (InfoRows, vòng 3 §2). */}
      <InfoRows className="xg-summary" aria-label="Thông tin đã gửi" items={[
        { label: "Họ và tên", value: name }, { label: "Số điện thoại", value: phone },
        !!choice && { label: form.choiceLabel, value: choice }, !!date && { label: form.dateLabel, value: fmtDay(date) },
        kind === "car" && !!showroom && { label: "Showroom", value: showroom },
      ]} />
    </div>
  </Screen>;

  return <Screen title={form.title} onBack={onBack} inline header={head()}
    footer={<Button variant="primary" size="48" className="w-full" disabled={!consent || sending} onClick={submit}>
      {sending ? <><LoaderCircle size={18} className="xg-spin" />Đang gửi…</> : "Gửi"}</Button>}>
    <div ref={top} className="xg-light xg-form" aria-busy={sending}>
      <Section title="Thông tin liên hệ">
        <div className="xg-stack">
          <TextField label="Họ và tên *" value={name} onChange={e => setName(e.target.value)} autoComplete="name" error={show("name")} aria-invalid={!!show("name")} />
          <TextField label="Số điện thoại *" value={phone} onChange={e => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" error={show("phone")} aria-invalid={!!show("phone")} />
          <TextField label="Email" value={email} onChange={e => setEmail(e.target.value)} inputMode="email" autoComplete="email" error={show("email")} aria-invalid={!!show("email")} />
        </div>
      </Section>
      <Section title={kind === "car" ? "Thông tin lái thử" : "Thông tin xem nhà mẫu"}>
        <div className="xg-stack">
          <Choices label={form.choiceLabel} options={choices ?? form.choices} value={choice} onChange={setChoice} error={show("choice")} />
          <TextField label={`${form.dateLabel} *`} type="date" min={today} value={date} onChange={e => setDate(e.target.value)} error={show("date")} aria-invalid={!!show("date")} />
          {kind === "car"
            ? <Choices label="Showroom" options={SHOWROOMS} value={showroom} onChange={setShowroom} error={show("showroom")} />
            : <TextArea label="Ghi chú" value={note} onChange={setNote} rows={3} />}
        </div>
      </Section>
      <div className="xg-consent">
        <Checkbox id="xg-consent" checked={consent} onChange={setConsent} aria-label="Tôi đồng ý với Chính sách quyền riêng tư của VinClub" />
        <label htmlFor="xg-consent">Tôi đồng ý với Chính sách quyền riêng tư của VinClub và việc chia sẻ thông tin liên hệ với {kind === "car" ? "VinFast" : "Vinhomes"}.</label>
      </div>
    </div>
  </Screen>;
}
