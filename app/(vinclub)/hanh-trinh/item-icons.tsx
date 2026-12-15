"use client";

import { useId } from "react";

export type IconKind = "key" | "ticket" | "racket" | "badge"
  | "shell" | "sunglasses" | "blueprint" | "trophy" | "chest" | "vf3" | "compass";

const rarity: Record<IconKind, string> = {
  key: "#B784FF", ticket: "#5AB0FF", racket: "#5AB0FF", badge: "#F5C451",
  shell: "#9FB3C8", sunglasses: "#5AB0FF", blueprint: "#5AB0FF",
  trophy: "#B784FF", chest: "#B784FF", vf3: "#F5C451", compass: "#2EE6FF",
};
const shield = "M64 13 103 28v29c0 26-15 44-39 58-24-14-39-32-39-58V28Z";
const ticket = "M18 34h92v15a12 12 0 0 0 0 24v15H18V73a12 12 0 0 0 0-24Z";

export function ItemIcon({ kind, size = 40 }: { kind: IconKind; size?: number }) {
  const id = useId();
  const name = (part: string) => `${id}-${part}`;
  const paint = (part: string) => `url(#${name(part)})`;
  const tint = rarity[kind];

  return (
    <svg width={size} height={size} viewBox="0 0 128 128" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={name("aura")}>
          <stop stopColor={tint} stopOpacity=".48" />
          <stop offset=".67" stopColor={tint} stopOpacity=".17" />
          <stop offset="1" stopColor={tint} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={name("gold")} x2=".8" y2="1">
          <stop stopColor="#FFF3BC" />
          <stop offset=".32" stopColor="#F3CB75" />
          <stop offset=".53" stopColor="#A66328" />
          <stop offset=".68" stopColor="#FBE199" />
          <stop offset="1" stopColor="#97602C" />
        </linearGradient>
        <linearGradient id={name("violet")} x2=".8" y2="1">
          <stop stopColor="#F9DDFF" />
          <stop offset=".35" stopColor="#B481ED" />
          <stop offset=".72" stopColor="#54357E" />
          <stop offset="1" stopColor="#D3A4FE" />
        </linearGradient>
        <linearGradient id={name("sea")} x2=".65" y2="1">
          <stop stopColor="#ACF7FC" />
          <stop offset=".35" stopColor="#3EA6D0" />
          <stop offset=".67" stopColor="#1C548B" />
          <stop offset="1" stopColor="#152D5C" />
        </linearGradient>
        <linearGradient id={name("green")} x2=".8" y2="1">
          <stop stopColor="#257A75" />
          <stop offset=".54" stopColor="#134245" />
          <stop offset="1" stopColor="#0A252F" />
        </linearGradient>
        <filter id={name("shadow")} x="-.2" y="-.2" width="1.4" height="1.5">
          <feDropShadow dx="1" dy="4" stdDeviation="3.5" floodColor="#030711" floodOpacity=".87" />
        </filter>
        <clipPath id={name("strings")}>
          <ellipse cx="64" cy="39" rx="19" ry="25" />
        </clipPath>
        <linearGradient id={name("nacre")} x2=".75" y2="1">
          <stop stopColor="#FFF5E9" />
          <stop offset=".32" stopColor="#E8C7CC" />
          <stop offset=".72" stopColor="#8A7298" />
          <stop offset="1" stopColor="#52465F" />
        </linearGradient>
        <radialGradient id={name("pearl")} cx=".34" cy=".26" r=".75">
          <stop stopColor="#FFFFFF" />
          <stop offset=".43" stopColor="#FFF1E2" />
          <stop offset=".77" stopColor="#D4C3DD" />
          <stop offset="1" stopColor="#847AAB" />
        </radialGradient>
        <linearGradient id={name("glass")} x2=".8" y2="1">
          <stop stopColor="#7F9CB4" />
          <stop offset=".39" stopColor="#334B63" />
          <stop offset=".45" stopColor="#243649" />
          <stop offset="1" stopColor="#0E1828" />
        </linearGradient>
        <linearGradient id={name("lacquer")} x2=".46" y2="1">
          <stop stopColor="#92E1CB" />
          <stop offset=".31" stopColor="#4AAE9C" />
          <stop offset=".57" stopColor="#23796E" />
          <stop offset="1" stopColor="#154640" />
        </linearGradient>
        <radialGradient id={name("tennis")} cx=".29" cy=".22" r=".79">
          <stop stopColor="#F5FFB0" />
          <stop offset=".53" stopColor="#C5DC59" />
          <stop offset="1" stopColor="#687F30" />
        </radialGradient>
        {kind === "compass" && (
          <linearGradient id={name("compass-needle")} x2=".25" y2="1">
            <stop stopColor="#D7FFFF" />
            <stop offset=".38" stopColor={tint} />
            <stop offset="1" stopColor="#087DAB" />
          </linearGradient>
        )}
      </defs>

      <circle cx="64" cy="64" r="64" fill={paint("aura")} />
      <g filter={paint("shadow")}>
        {kind === "key" && (
          <g transform="rotate(43 64 64)">
            <path d="M58 48h13v26h13v11H71v5h10v10H71v10l-7 5-6-5Z"
              fill={paint("gold")} stroke="#FFE7A8" strokeWidth="1.8" />
            <path d="M60 57v50" stroke="#FFEDBC" strokeWidth="2" opacity=".67" />
            <path d="M64 9 83 19 89 37 79 55 64 61 49 55 39 37 45 19Z"
              fill={paint("gold")} stroke="#FFF0BB" strokeWidth="2" />
            <path d="M64 15 79 23 83 37 75 50 64 55 53 50 45 37 49 23Z"
              fill={paint("violet")} stroke="#5F386D" strokeWidth="2.5" />
            <circle cx="64" cy="34" r="10.5" fill="#211533" stroke="#F2CEFA" strokeWidth="2.5" />
            <path d="m48 26 3-5 11-6" fill="none" stroke="#FFF3FF" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {kind === "ticket" && (
          <g transform="rotate(-19 64 62)">
            <path d={ticket} transform="translate(0 4)" fill="#17345C" stroke="#0C2448" strokeWidth="3" />
            <path d={ticket} fill={paint("sea")} stroke="#A2E3FF" strokeWidth="2.3" />
            <path d="M26 41h76M26 81h76" stroke="#D1F7FF" strokeWidth="1.2" opacity=".6" />
            <path d="M81 44v34" stroke="#B8EAFD" strokeWidth="1.8" strokeDasharray="3 4" />
            <path d="M34 62c4-4 8-4 12 0s8 4 12 0 8-4 12 0m-36 9c4-4 8-4 12 0s8 4 12 0 8-4 12 0"
              fill="none" stroke="#E4FCFF" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M43 61V51q0-5 5-5 4 0 4 4m2 12V51q0-5 5-5 4 0 4 4M43 55h11"
              fill="none" stroke="#E4FCFF" strokeWidth="2.3" strokeLinecap="round" />
            <path d="m92 55 4 6-4 6-4-6Z" fill="#B9EFFF" />
          </g>
        )}

        {kind === "racket" && (
          <g transform="rotate(37 64 64)">
            <path d="m49 59 15 26 15-26M64 81v29" fill="none" stroke="#102948" strokeWidth="10" strokeLinejoin="round" />
            <path d="m49 59 15 26 15-26M64 81v29" fill="none" stroke="#96DDF4" strokeWidth="6" strokeLinejoin="round" />
            <ellipse cx="64" cy="39" rx="25" ry="31" fill={paint("sea")} stroke="#BDEFFF" strokeWidth="2" />
            <ellipse cx="64" cy="39" rx="19" ry="25" fill="#122842" stroke="#0B203A" strokeWidth="2" />
            <path d="M50 13v52m7-52v52m7-52v52m7-52v52m7-52v52M43 20h42m-42 7h42m-42 7h42m-42 7h42m-42 7h42m-42 7h42m-42 7h42"
              clipPath={paint("strings")} stroke="#C4E6F3" strokeWidth="1.55" opacity=".85" />
            <path d="M43 33c2-10 7-17 15-20" fill="none" stroke="#F0FCFF" strokeWidth="2" strokeLinecap="round" />
            <rect x="57" y="87" width="14" height="29" rx="3" fill="#315E85" stroke="#BCE4F5" strokeWidth="2" />
            <path d="m58 94 12-4m-12 11 12-4m-12 11 12-4" stroke="#6799BF" strokeWidth="1.7" />
            <path d="M57 114h14" stroke="#DBF2FA" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {kind === "badge" && (
          <>
            <path d={shield} fill={paint("gold")} stroke="#FFE6A6" strokeWidth="2" />
            <path d="m64 23 30 12v22c0 21-11 35-30 48-19-13-30-27-30-48V35Z"
              fill={paint("green")} stroke="#78451E" strokeWidth="2.6" />
            <path d="m64 31 2.5 5.5 6 .8-4.4 4.2 1 6-5.1-2.9-5.1 2.9 1-6-4.4-4.2 6-.8Z" fill="#FFE6A2" />
            <path d="M46 75c8-10 12-17 18-25 5 9 11 17 18 25H70v12H58V75Z"
              fill={paint("gold")} stroke="#FFD987" strokeWidth="1.4" />
            <path d="m64 51-6 24m6-24 6 24M64 54v32M44 83q8 9 20 14 12-5 20-14"
              fill="none" stroke="#FFF0B8" strokeWidth="1.5" opacity=".8" />
            <path d="m29 43 1-12 28-12" fill="none" stroke="#FFF8D3" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {kind === "shell" && (
          <g transform="rotate(-12 64 64)">
            <path d="M61 83C41 81 22 65 16 51c-4-9 1-18 10-19 1-10 12-15 21-12 6-9 19-10 25-3 10-5 22 0 24 10 11 0 19 8 17 18-4 17-24 32-49 39Z"
              fill={paint("nacre")} stroke="#F3D9DB" strokeWidth="2.2" />
            <path d="M26 34c6 14 17 30 35 45M47 22c1 18 7 38 15 57M72 19c2 20-2 40-8 60m30-50c-4 19-17 38-29 50m43-38C99 56 85 70 66 80"
              fill="none" stroke="#765C7C" strokeWidth="3" opacity=".62" />
            <path d="M29 34c7 16 17 29 28 38M51 23c1 12 4 25 8 36m16-37c0 15-2 28-6 40m28-31c-4 13-11 25-20 35"
              fill="none" stroke="#FFF3E7" strokeWidth="2.2" strokeLinecap="round" opacity=".78" />
            <path d="M15 71c12-8 25-1 48 6 17-6 34-14 49-8-7 17-23 33-49 37C39 104 21 90 15 71Z"
              fill={paint("nacre")} stroke="#F4D7DB" strokeWidth="2.2" />
            <path d="M18 72c15-2 27 9 45 12 17-4 32-15 45-14-9 12-26 23-45 25-19-1-37-12-45-23Z"
              fill="#625273" stroke="#C8A5BE" strokeWidth="1.6" />
            <circle cx="64" cy="79" r="13" fill={paint("pearl")} stroke="#FAE9E9" strokeWidth="1.5" />
            <path d="M25 85c10 9 25 15 38 16 15-2 30-9 39-19" fill="none" stroke="#FFE9E5" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {kind === "sunglasses" && (
          <g transform="rotate(-13 64 64)">
            <path d="m17 49 26-14 13 3m55 11L85 35l-13 3"
              fill="none" stroke={paint("gold")} strokeWidth="4.4" strokeLinecap="round" />
            <path d="M53 49q11-12 22 0M54 57q10-9 20 0" fill="none"
              stroke={paint("gold")} strokeWidth="3.8" strokeLinecap="round" />
            <path d="M14 49c9-6 30-7 40 1 5 5 1 15-5 24-5 8-11 13-18 12-12-2-18-15-21-28-1-4 1-7 4-9Zm100 0c-9-6-30-7-40 1-5 5-1 15 5 24 5 8 11 13 18 12 12-2 18-15 21-28 1-4-1-7-4-9Z"
              fill={paint("glass")} stroke={paint("gold")} strokeWidth="4" />
            <path d="M15 50c11-6 29-6 37 0m24 0c9-6 29-6 37 0"
              fill="none" stroke="#FFF2BB" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M18 54q17-7 30 0l-26 13Zm59 0q17-7 33 0L82 69Z" fill="#B9E5FF" opacity=".27" />
            <path d="M22 72q6 10 13 9m56 0q9 2 15-10" fill="none" stroke="#8DB6D1" strokeWidth="1.6" opacity=".7" />
          </g>
        )}

        {kind === "blueprint" && (
          <g transform="rotate(-21 64 64)">
            <path d="M29 28h67c8 0 13 7 13 15v48c0 8-5 12-13 12H31Z"
              fill={paint("sea")} stroke="#A3DDFA" strokeWidth="2" />
            <path d="M46 36h50c5 0 8 3 8 7v44c-5-4-11-4-16 0H46Z"
              fill="#183E70" stroke="#518EB9" strokeWidth="1.5" />
            <path d="M51 47h45v33H51Zm17 0v15H51m17 0h15v18m0-33v10h13M59 80V70h9m-17-28h45m4 5v33"
              fill="none" stroke="#B4EDFF" strokeWidth="2" strokeLinejoin="round" />
            <path d="M30 28c9 0 15 6 15 15v48c0 9-6 14-15 14S16 99 16 91V43c0-9 5-15 14-15Z"
              fill={paint("sea")} stroke="#B1E9FF" strokeWidth="2" />
            <path d="M16 65q14 8 29 0v13q-15 8-29 0Z" fill={paint("gold")} stroke="#FFE5A4" strokeWidth="1.6" />
            <path d="M22 44v16m0 24v6" stroke="#D7FAFF" strokeWidth="2.3" strokeLinecap="round" opacity=".8" />
            <ellipse cx="30" cy="93" rx="10" ry="6.5" fill="#142C54" stroke="#73BADB" strokeWidth="1.8" />
            <path d="M27 94q0-5 8-3" fill="none" stroke="#ACDCF4" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M90 89c6-4 13-2 14 2s-3 9-9 9" fill="none" stroke="#9AD9F2" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {kind === "trophy" && (
          <>
            <path d="M37 32H17v10c0 17 10 29 29 30m45-40h20v10c0 17-10 29-29 30"
              fill="none" stroke="#733E20" strokeWidth="9" strokeLinejoin="round" />
            <path d="M37 32H17v10c0 17 10 29 29 30m45-40h20v10c0 17-10 29-29 30"
              fill="none" stroke={paint("gold")} strokeWidth="6" strokeLinejoin="round" />
            <path d="M58 68h12v19c0 5 5 9 12 11v5H46v-5c7-2 12-6 12-11Z"
              fill={paint("gold")} stroke="#F7D488" strokeWidth="1.8" />
            <path d="M32 24h64l-3 23C91 68 80 80 64 80S37 68 35 47Z"
              fill={paint("gold")} stroke="#FFE6A2" strokeWidth="2.2" />
            <path d="M38 32c1 15 3 25 8 31m44-30c-1 9-2 15-4 21"
              fill="none" stroke="#FFF1B6" strokeWidth="2.5" strokeLinecap="round" opacity=".72" />
            <rect x="30" y="21" width="68" height="8" rx="4" fill={paint("gold")} stroke="#FFF2BF" strokeWidth="1.8" />
            <circle cx="64" cy="51" r="14" fill={paint("tennis")} stroke="#93652C" strokeWidth="2" />
            <path d="M55 42c7 7 7 14 2 21m15-24c-3 7-1 14 5 18"
              fill="none" stroke="#FBFFDC" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M44 99h40l7 8v6H37v-6Z" fill={paint("gold")} stroke="#FFE3A0" strokeWidth="1.8" />
            <path d="M38 108h52" stroke="#784722" strokeWidth="2" />
          </>
        )}

        {kind === "chest" && (
          <>
            <path d="m15 61 70-1 28-17v38l-25 22-66-4Z" fill={paint("violet")} stroke="#EAC8FF" strokeWidth="2" />
            <path d="m85 64 28-21v38l-25 22Z" fill="#47305F" stroke="#C49AE8" strokeWidth="1.8" />
            <path d="m15 61 3-16c2-10 8-16 16-17l56-5c13 0 22 6 23 20L85 65Z"
              fill={paint("violet")} stroke="#F0CAFF" strokeWidth="2" />
            <path d="m84 63 29-20c-1-12-9-19-20-20 5 4 7 10 6 19Z" fill="#624482" />
            <path d="M24 62l3-15q3-12 13-15l10-1q-11 6-12 18l-2 14m32 2 2-17q1-15 10-23l9-1q-8 9-9 25l-1 16M24 66l4 32 10 1-1-32m32 2 1 31 11 1-1-33"
              fill={paint("gold")} stroke="#FFDF98" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="m17 62 68 5 27-21" fill="none" stroke="#FF9EDC" strokeWidth="7" opacity=".42" />
            <path d="m17 62 68 5 27-21" fill="none" stroke="#FFE7BD" strokeWidth="3.2" strokeLinecap="round" />
            <path d="m21 95 66 5 25-20" fill="none" stroke={paint("gold")} strokeWidth="4.5" strokeLinejoin="round" />
            <path d="m46 60 14 1 3 6-2 15-16-1-1-15Z" fill={paint("gold")} stroke="#FFEDBC" strokeWidth="1.8" />
            <path d="M53 67a2.5 2.5 0 0 1 1 5v4h-3v-4a2.5 2.5 0 0 1 2-5Z" fill="#62405E" />
            <path d="m46 49 8-7 8 6-8 6Zm48 25 8-9-1 10-6 7Z"
              fill="none" stroke="#F6CE86" strokeWidth="1.7" />
          </>
        )}

        {kind === "compass" && (
          <g transform="rotate(-14 64 64)">
            <path d="M56 27v-5a8 8 0 0 1 16 0v5" fill="none"
              stroke={paint("gold")} strokeWidth="5" />
            <path d="M58 20a6 6 0 0 1 10-4" fill="none"
              stroke="#FFF2BF" strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="64" cy="71" r="43" fill="#704122" stroke="#BD8648" strokeWidth="2" />
            <circle cx="64" cy="66" r="43" fill={paint("gold")} stroke="#FFE5A8" strokeWidth="2.2" />
            <circle cx="64" cy="66" r="34" fill={paint("glass")} stroke="#72431F" strokeWidth="2.5" />
            <circle cx="64" cy="66" r="31" fill="none" stroke="#F5CF89" strokeWidth="1.4"
              strokeDasharray="1.6 4.49" opacity=".78" />
            <path d="m64 38 3 5-3 5-3-5Zm0 46 3 5-3 5-3-5ZM36 66l5-3 5 3-5 3Zm46 0 5-3 5 3-5 3Z"
              fill="#F3D598" />
            <path d="m64 47 3.5 15.5L83 66l-15.5 3.5L64 85l-3.5-15.5L45 66l15.5-3.5Z"
              fill="#A7865E" opacity=".62" />
            <g transform="rotate(49 64 66)">
              <path d="M64 39 74 66 64 93 54 66Z" fill="#102336" stroke="#102336" strokeWidth="3" />
              <path d="M64 39 74 66H54Z" fill={paint("compass-needle")} />
              <path d="M54 66h20L64 93Z" fill={paint("gold")} />
              <path d="M64 39v27H54Z" fill="#D9FFFF" opacity=".4" />
              <path d="M64 66h10L64 93Z" fill="#6F421D" opacity=".48" />
            </g>
            <circle cx="64" cy="66" r="4.5" fill={paint("gold")} stroke="#FFF1C2" strokeWidth="1.3" />
            <path d="M25 58a40 40 0 0 1 28-29m29 73a40 40 0 0 0 20-23"
              fill="none" stroke="#FFF3CB" strokeWidth="2.3" strokeLinecap="round" opacity=".85" />
            <path d="M37 53a30 30 0 0 1 13-13" fill="none"
              stroke="#DBF7FF" strokeWidth="1.7" strokeLinecap="round" opacity=".65" />
          </g>
        )}
        {kind === "vf3" && (
          <>
            <path d="m9 98 63 7 46-20v8l-45 21-64-8Z" fill="#634528" stroke="#DFA96A" strokeWidth="1.8" />
            <path d="m9 98 45-19 64 6-46 20Z" fill="#3B3435" stroke={paint("gold")} strokeWidth="2" />
            <path d="M27 70 97 61l14 13-9 21-67 3-14-10Z" fill="#112829" />
            <ellipse cx="45" cy="84" rx="10" ry="14" fill="#142126" stroke="#58716F" strokeWidth="2" />
            <ellipse cx="100" cy="75" rx="8" ry="12" fill="#142126" stroke="#58716F" strokeWidth="2" />
            <path d="m20 63 16-9 13-21 31-10 26 9 4 17 4 8v17l-7 4c1-9-3-14-8-12-5 2-8 9-8 18L56 98c0-10-4-15-10-14-5 1-7 6-7 12L17 89l-3-10Z"
              fill={paint("lacquer")} stroke="#95E1CE" strokeWidth="2" strokeLinejoin="round" />
            <path d="m49 34 30-10 27 9-26 10Z" fill="#C3E8DD" stroke="#9BD5C7" strokeWidth="1.4" />
            <path d="m51 37 26 8-11 19-28-8Zm30 8 22-9 4 13-33 14Z"
              fill={paint("glass")} stroke="#152F37" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="m93 40 1 14m-9-10 12-5m-46 3-7 11 16 5"
              fill="none" stroke="#9DBCC4" strokeWidth="1.7" opacity=".7" />
            <path d="m16 74 26 8 22-9-9 13-15 6-24-7Z" fill="#152E32" stroke="#416F69" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="m30 73 15 4-1 6-15-4Z" fill="#142B32" stroke="#5C998D" strokeWidth="1.5" />
            <path d="m20 67 10 4-1 6-11-4Zm25 9 13-5-2 8-12 5Z" fill="#EAFCDF" stroke="#9EEBD7" strokeWidth="1.5" />
            <path d="m18 79 21 7m11-19 13-5" fill="none" stroke="#B8F0DC" strokeWidth="1.6" strokeLinecap="round" opacity=".74" />
            <path d="m67 69 41-17M73 66l-4 21 19-8m-5-12 6-3" fill="none" stroke="#B8F0DC" strokeWidth="1.6" strokeLinecap="round" />
            <path d="m58 97 32-13" stroke="#1A3635" strokeWidth="3" />
            <ellipse cx="46" cy="93" rx="3.3" ry="5" fill="#A0B7B2" />
            <ellipse cx="100" cy="79" rx="3.2" ry="5" fill="#A0B7B2" />
          </>
        )}
      </g>
    </svg>
  );
}
