"use client";

import { useId } from "react";

const ranks = [
  {
    rim: ["#FFE1BC", "#C77E4D", "#733A29", "#F1AE72", "#81402D"],
    enamel: ["#855137", "#482A23", "#20191E"],
    edge: "#49251D",
    glow: "#E8965E",
    crest: "M64 13 101 31V64Q101 96 64 116 27 96 27 64V31Z",
    inset: "M64 25 91 38V64Q91 90 64 104 37 90 37 64V38Z",
    numeral: "M50 48 62 41H72V77H81V87H48V77H60V53L50 58Z",
  },
  {
    rim: ["#FAFCFF", "#AFB7C2", "#5E6775", "#ECF1F7", "#737E8E"],
    enamel: ["#596779", "#344151", "#1B2536"],
    edge: "#293B50",
    glow: "#9ED5FD",
    crest: "M64 10 83 22 106 28 102 72 93 94 64 116 35 94 26 72 22 28 45 22Z",
    inset: "M64 23 80 32 95 36 92 70 84 88 64 103 44 88 36 70 33 36 48 32Z",
    numeral: "M45 55C45 45 53 40 64 40S82 46 82 55C82 63 77 67 69 73L62 77H83V87H45V78L63 64C68 60 70 58 70 55C70 51 68 50 64 50C59 50 57 52 57 55Z",
  },
  {
    rim: ["#FFF4C9", "#DFC16B", "#956022", "#FFE698", "#AE712A"],
    enamel: ["#397E72", "#1A4A48", "#0F292E"],
    edge: "#563923",
    glow: "#FFD174",
    crest: "M64 9 81 20 102 25 111 40 101 78 92 96 64 117 36 96 27 78 17 40 26 25 47 20Z",
    inset: "M64 22 78 30 95 34 99 42 91 74 83 89 64 103 45 89 37 74 29 42 33 34 50 30Z",
    numeral: "M45 49Q50 40 64 40C75 40 82 45 82 53Q82 60 75 63 84 66 84 74C84 83 76 88 64 88Q51 88 44 79L52 72Q57 78 64 78C69 78 72 76 72 73S69 68 64 68H57V59H64C68 59 70 57 70 54S68 50 63 50Q57 50 52 55Z",
  },
  {
    rim: ["#F9FFFF", "#A7DDE7", "#507E9D", "#DBFCFF", "#608EB5"],
    enamel: ["#3A7B99", "#244A70", "#152946"],
    edge: "#28465F",
    glow: "#8DEBFF",
    crest: "M64 12 78 23 96 26 106 43 97 84 85 102 64 118 43 102 31 84 22 43 32 26 50 23Z",
    inset: "M64 26 74 33 89 36 95 45 87 80 77 95 64 105 51 95 41 80 33 45 39 36 54 33Z",
    numeral: "M63 41H76V69H84V79H76V87H64V79H43V69ZM64 56 54 69H64Z",
  },
];

const wing = "M40 58 8 34Q7 47 20 58L9 54Q11 65 25 73L15 70Q20 84 34 87L25 85Q31 98 47 98Z";

export function LevelBadge({ level, size = 48 }: { level: number; size?: number }) {
  const id = useId();
  const rank = Math.min(4, Math.max(1, Math.trunc(level) || 1));
  const { rim, enamel, edge, glow, crest, inset, numeral } = ranks[rank - 1];
  const name = (part: string) => `${id}-${part}`;
  const paint = (part: string) => `url(#${name(part)})`;

  return (
    <svg width={size} height={size} viewBox="0 0 128 128" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={name("aura")}>
          <stop stopColor={glow} stopOpacity=".49" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={name("metal")} x1=".14" y1="0" x2=".72" y2="1">
          <stop stopColor={rim[0]} />
          <stop offset=".28" stopColor={rim[1]} />
          <stop offset=".49" stopColor={rim[2]} />
          <stop offset=".72" stopColor={rim[3]} />
          <stop offset="1" stopColor={rim[4]} />
        </linearGradient>
        <radialGradient id={name("enamel")} cx=".35" cy=".13" r=".85">
          <stop stopColor={enamel[0]} />
          <stop offset=".53" stopColor={enamel[1]} />
          <stop offset="1" stopColor={enamel[2]} />
        </radialGradient>
        <linearGradient id={name("numeral")} x2=".18" y2="1">
          <stop stopColor="#FFFFFF" />
          <stop offset=".48" stopColor={rim[0]} />
          <stop offset=".52" stopColor={rim[3]} />
          <stop offset="1" stopColor={rim[1]} />
        </linearGradient>
        <filter id={name("shadow")} x="-.2" y="-.2" width="1.4" height="1.45">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0A111B" floodOpacity=".63" />
        </filter>
        <clipPath id={name("face")}>
          <path d={inset} />
        </clipPath>
      </defs>

      <circle cx="64" cy="64" r="63" fill={paint("aura")} />
      <g strokeLinejoin="round" filter={paint("shadow")}>
        {rank === 4 && (
          <>
            {[undefined, "translate(128 0) scale(-1 1)"].map((transform, index) => (
              <g key={index} transform={transform}>
                <path d={wing} fill={paint("metal")} stroke={edge} strokeWidth="3" />
                <path d="M10 38 35 61M14 57l24 18m-17-1 20 14" fill="none"
                  stroke={rim[0]} strokeWidth="1.65" strokeLinecap="round" />
              </g>
            ))}
          </>
        )}

        <path d={crest} fill={paint("metal")} stroke={edge} strokeWidth="4" />
        <path d={crest} fill="none" stroke={rim[3]} strokeWidth="1.5" />
        <path d={inset} fill={paint("enamel")} stroke={rim[2]} strokeWidth="2.8" />
        <path d={inset} fill="none" stroke={rim[0]} strokeWidth=".8" strokeOpacity=".58" />

        <g clipPath={paint("face")}>
          <path d="M23 42 64 19 105 42 64 35Z" fill={rim[0]} opacity=".18" />
          <path d="M22 42 64 35 38 65 27 87Z" fill={rim[0]} opacity=".085" />
          <path d="M29 92Q47 98 63 91T100 89V110H29Z" fill={glow} opacity=".2" />
          <path d="M29 92Q47 98 63 91T100 89M38 101Q52 103 67 97T94 96"
            fill="none" stroke={rim[3]} strokeWidth="1.6" opacity=".56" />
        </g>

        {rank === 3 && (
          <path d="m64 13 8 6-8 6-8-6Z" fill={rim[0]} stroke={rim[2]} strokeWidth="1.25" />
        )}

        {rank === 4 && (
          <>
            <path d="m64 5 13 12-13 12-13-12Z" fill={paint("metal")} stroke={edge} strokeWidth="2" />
            <path d="m64 8 9 9-9 8-9-8Z" fill="#4B9FC3" />
            <path d="m64 8 4 9-4 8-4-8Z" fill="#D8FBFF" />
            <path d="m55 17 9-9 9 9Z" fill="#E8FCFF" opacity=".5" />
          </>
        )}

        <path d={numeral} transform="translate(0 2)" fill="#101622" stroke="#101622"
          strokeWidth="2.8" strokeOpacity=".7" fillRule="evenodd" />
        <path d={numeral} fill={paint("numeral")} stroke={rim[0]} strokeWidth="1" fillRule="evenodd" />
      </g>
    </svg>
  );
}
