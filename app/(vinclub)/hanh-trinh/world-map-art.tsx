"use client";

import { useId } from "react";

const lagoon = "M278 548C346 514 402 557 480 531S629 529 671 580C710 626 674 681 684 727S718 849 668 911C613 982 528 1014 450 995S311 968 258 965C171 960 123 908 137 837C148 778 191 751 192 687S210 582 278 548Z";
const island = "M338 687C378 656 415 654 462 658C508 660 549 671 572 706C594 739 584 777 566 804C541 842 497 869 449 869C407 869 382 853 352 839C319 824 307 802 312 767S312 710 338 687Z";
const coast = "M872-40C812 42 861 117 899 165C937 213 900 277 901 330L898 376C896 423 883 433 899 488C919 556 980 600 981 675C982 745 927 797 915 867C894 992 963 1040 955 1154C949 1231 895 1282 903 1343L927 1440H1070V-40Z";
const park = "M658 1033Q692 994 780 1005Q845 1008 873 1060L889 1176Q868 1219 816 1220L786 1163 789 1088 655 1080Z";
const resort = "M155 371Q203 346 239 364Q273 376 303 399Q329 434 301 463Q264 485 237 471L173 464Q139 451 145 411Z";
const mainPool = "M177 393C194 377 215 382 235 391L265 405C282 414 297 424 292 442C284 461 266 456 252 451L229 438C207 428 194 441 178 431C164 422 165 406 177 393Z";

const avenues = [
  "M-30 162C139 191 274 119 422 152S633 193 742 148Q801 131 885 165",
  "M-20 552C91 467 91 321 138 250S268 205 331 232C410 266 417 391 483 447S630 464 699 432L900 426",
  "M423 152C403 225 472 270 553 269S660 218 717 218H902",
  "M610 245C579 299 595 379 651 389H895",
  "M-30 948C47 931 80 871 81 784S86 632 164 581Q240 531 347 516Q419 502 457 421",
  "M-20 1090C97 1039 194 1012 299 1024S477 1082 566 1035 709 955 752 860C796 763 807 642 757 560Q720 490 650 454",
  "M753 862Q868 896 856 962Q834 1009 866 1035Q899 1081 900 1182C898 1270 865 1318 849 1430",
  "M-20 1245C115 1267 189 1180 284 1190S420 1259 524 1234H894",
  "M566 1035C586 1101 552 1163 560 1229Q572 1301 610 1418",
  "M85 1062C114 1128 103 1215 130 1318L151 1430",
  "M-20 1360C109 1339 258 1382 400 1354S673 1308 882 1315",
];

const streets = [
  "M130 261Q148 289 199 317T312 353Q364 360 390 335M106 326Q135 361 169 363M172 472Q161 503 126 524M309 452Q355 455 407 423",
  "M337 705Q376 715 405 697T497 687Q541 694 559 718M335 805Q377 841 433 838T545 806",
  "M409 680Q399 738 427 765T449 853M493 686Q464 717 489 753T507 836M327 757Q367 749 407 755T486 771Q537 779 575 752",
  "M642 256H887M630 302H851M625 349H887M653 257V389M728 222V389M801 220V388M878 220V390",
  "M609 1079H781L798 1175H883M583 1119H793M578 1162H798M572 1204H888M634 1078V1234M704 1080V1234M774 1085L786 1232",
  "M141 1098Q246 1052 334 1081L387 1125 327 1164 201 1170 141 1098M226 1106L291 1158M151 1284Q245 1230 333 1254L389 1303Q259 1322 151 1284",
];

const meadows = [
  "M-20 0H861Q819 53 851 113C742 121 668 159 519 133S240 98 124 136L-20 142Z",
  "M-20 192Q53 203 113 184Q131 215 101 268L56 376-20 419Z",
  "M-20 591Q43 558 103 572C63 637 55 672 57 759Q63 839-20 900Z",
  "M350 197Q373 191 403 181Q431 251 506 289L483 376Q440 360 417 317T350 197Z",
  "M488 393Q515 340 561 346L602 412Q563 442 531 438Z",
  "M730 465L874 450Q874 514 922 577L856 583 804 527Z",
  "M803 755Q815 677 809 634L922 617Q965 672 926 748L871 809Z",
  "M390 1116Q478 1120 536 1078L534 1186Q510 1227 456 1216T376 1160Z",
  "M-20 1115L64 1090Q105 1161 66 1215L-20 1228Z",
  "M-10 1274L86 1269 106 1336-20 1338Z",
  "M643 1350L833 1336 817 1420 644 1430Z",
];

type Grove = readonly [x: number, y: number, columns: number, rows: number, step: number];
const groves: Grove[] = [
  [8, 24, 20, 4, 41], [4, 225, 3, 4, 28], [13, 626, 3, 7, 35],
  [464, 304, 4, 3, 23], [513, 392, 4, 2, 20], [807, 480, 4, 2, 22],
  [832, 635, 4, 5, 25], [111, 885, 2, 4, 24], [655, 928, 4, 3, 25],
  [417, 1121, 5, 3, 24], [24, 1142, 3, 3, 25], [15, 1293, 3, 2, 25],
  [667, 1361, 6, 2, 28], [175, 1225, 7, 1, 23], [165, 538, 7, 1, 21],
  [290, 994, 7, 1, 25], [327, 790, 1, 2, 19], [365, 678, 5, 1, 20],
  [373, 830, 4, 1, 26], [527, 815, 2, 1, 16], [798, 1033, 4, 1, 18],
  [849, 1153, 2, 3, 18], [678, 1028, 5, 1, 19], [804, 1198, 4, 1, 18],
  [822, 547, 3, 2, 20], [733, 499, 2, 3, 23], [28, 1006, 5, 1, 22],
  [505, 1249, 2, 3, 22], [469, 1308, 4, 1, 22], [681, 1258, 6, 1, 24],
];

type Row = readonly [x: number, y: number, count: number, spacing: number, rise: number, scale?: number];
const villas: Row[] = [
  [163, 269, 5, 28, 4], [285, 297, 3, 25, 13], [139, 309, 3, 25, 12],
  [102, 383, 3, 6, 28, .88], [337, 392, 3, 8, 25, .9], [202, 491, 4, 27, 4],
  [354, 715, 3, 21, 1, .78], [424, 714, 3, 20, -1, .78], [506, 708, 3, 18, 8, .73],
  [348, 738, 3, 23, 1, .82], [431, 739, 3, 19, 4, .76], [511, 741, 3, 19, 4, .78],
  [350, 781, 3, 22, -1, .8], [424, 785, 3, 22, 4, .8], [505, 796, 3, 20, -8, .76],
  [362, 807, 3, 20, 6, .74], [453, 820, 3, 19, -1, .74],
  [479, 322, 3, 25, -6, .85], [797, 588, 3, 22, 10, .85],
  [172, 1110, 4, 26, -8, .86], [234, 1144, 4, 25, -1, .88],
  [188, 1268, 5, 26, -3, .85], [248, 1299, 5, 25, 0, .85],
  [181, 175, 5, 27, -4, .77], [670, 183, 5, 26, -3, .8],
];
const townhouses: Row[] = [
  [667, 242, 3, 18, 0], [743, 242, 3, 18, 0], [816, 242, 3, 18, 0],
  [666, 284, 3, 18, 0], [743, 284, 3, 18, 0], [816, 284, 2, 18, 0],
  [667, 331, 3, 18, 0], [743, 331, 3, 18, 0], [816, 331, 2, 18, 0],
  [668, 372, 3, 18, 0], [743, 372, 3, 18, 0], [816, 372, 3, 18, 0],
  [592, 1104, 2, 17, 0], [646, 1104, 3, 17, 0], [718, 1104, 3, 17, 0],
  [588, 1147, 2, 17, 0], [646, 1147, 3, 17, 0], [718, 1147, 3, 17, 0],
  [584, 1189, 2, 19, 0], [646, 1189, 3, 17, 0], [718, 1189, 3, 17, 0],
  [585, 1221, 2, 19, 0], [646, 1221, 3, 17, 0], [718, 1221, 3, 17, 0],
];

export function WorldMapArt() {
  const id = useId();
  const name = (part: string) => `${id}-${part}`;
  const ref = (part: string) => `#${name(part)}`;
  const paint = (part: string) => `url(${ref(part)})`;

  const rows = (layout: Row[], kind: string) => layout.map(([x, y, count, spacing, rise, scale = 1]) => (
    <g key={`${x}-${y}`}>
      {Array.from({ length: count }, (_, i) => (
        <use key={i} href={ref(kind)} transform={`translate(${x + i * spacing} ${y + i * rise}) scale(${scale})`}
          color={["#e7d5af", "#eedcbb", "#c6b48f", "#f0deb9"][i % 4]} />
      ))}
    </g>
  ));

  return (
    <svg viewBox="0 0 1000 1400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={name("land")} x2=".9" y2="1">
          <stop stopColor="#526b4d" /><stop offset=".42" stopColor="#3f5b47" /><stop offset="1" stopColor="#263f3c" />
        </linearGradient>
        <linearGradient id={name("lawn")} x2=".8" y2="1">
          <stop stopColor="#839359" /><stop offset=".5" stopColor="#5e7950" /><stop offset="1" stopColor="#3e644c" />
        </linearGradient>
        <radialGradient id={name("lagoon-depth")} cx=".48" cy=".54" r=".62">
          <stop stopColor="#073946" /><stop offset=".53" stopColor="#105968" /><stop offset=".8" stopColor="#207877" /><stop offset="1" stopColor="#48a59a" />
        </radialGradient>
        <linearGradient id={name("coast-depth")}>
          <stop stopColor="#409d91" /><stop offset=".4" stopColor="#106474" /><stop offset="1" stopColor="#123d55" />
        </linearGradient>
        <linearGradient id={name("pool")} x2="1" y2="1">
          <stop stopColor="#a2ead0" /><stop offset=".33" stopColor="#55c4c2" /><stop offset=".75" stopColor="#2696ac" /><stop offset="1" stopColor="#2cb4bb" />
        </linearGradient>
        <linearGradient id={name("roof")} x2=".65" y2="1">
          <stop stopColor="#859595" /><stop offset="1" stopColor="#43545d" />
        </linearGradient>
        <radialGradient id={name("leaf")} cx=".28" cy=".22" r=".79">
          <stop stopColor="#a2aa64" /><stop offset=".48" stopColor="#6c884e" /><stop offset="1" stopColor="#294c3e" />
        </radialGradient>
        <radialGradient id={name("vignette")} cx=".49" cy=".51" r=".71">
          <stop offset=".55" stopColor="#111e27" stopOpacity="0" /><stop offset="1" stopColor="#111e27" stopOpacity=".62" />
        </radialGradient>

        <pattern id={name("water-lines")} patternUnits="userSpaceOnUse" width="126" height="91">
          <path d="M12 15q9-2 17 0m37 25q13-3 26-1m8 32 13-1M25 70q13-3 24 0M90 8l9-1M4 50l5-1" fill="none" stroke="#a2e2d4" strokeOpacity=".28" strokeWidth="1.05" strokeLinecap="round" />
          <path d="M28 20l12-1m34 27 10-1m-45 31 18-1m50 2 9-1" fill="none" stroke="#082f49" strokeOpacity=".32" strokeWidth="1.1" />
        </pattern>
        <pattern id={name("grass")} patternUnits="userSpaceOnUse" width="59" height="43">
          <path d="m4 29 1 2 2-4m26-17 2 2 1-3m11 28 2-2m-26 1h2m24-14 2-3m-42-7h2" fill="none" stroke="#bed292" strokeOpacity=".29" strokeWidth=".8" />
          <path d="m21 18 2-3 2 2m31 15 1-2m-43 9 2-2m22-12h3" fill="none" stroke="#1e4138" strokeOpacity=".46" />
        </pattern>
        <pattern id={name("pavers")} patternUnits="userSpaceOnUse" width="8" height="5">
          <rect width="8" height="5" fill="#b7aa87" /><path d="M0 .5H8M2 0V2.5M6 2.5V5" stroke="#9e9174" strokeWidth=".55" />
        </pattern>
        <pattern id={name("deck")} patternUnits="userSpaceOnUse" width="4" height="8">
          <rect width="4" height="8" fill="#b49a73" /><path d="M0 0H4M0 4H4M2 0V4" stroke="#826f57" strokeWidth=".6" />
        </pattern>

        <clipPath id={name("lagoon-clip")}><path d={lagoon} /></clipPath>
        <clipPath id={name("coast-clip")}><path d={coast} /></clipPath>

        <g id={name("tree")}>
          <path d="M-7 2Q0-3 8 2L19 9Q18 14 11 13L-3 8Z" fill="#1e3830" opacity=".6" />
          <path d="M-7 4Q-13 2-11-5Q-11-10-6-12Q-2-16 4-13Q11-13 12-6Q17-1 11 4Q8 10 1 8Q-4 9-7 4Z" fill={paint("leaf")} />
          <path d="M-9-5Q-5-12 0-10L-2-7-6-6-6-3Z" fill="#c4b879" opacity=".62" />
          <path d="M0-2Q4-5 7-3L5 1 2 1 1 5-3 3ZM7-8 10-6 9-3 6-5Z" fill="#426449" />
        </g>
        <g id={name("palm")}>
          <path d="m0 0 13 8 7-2-15-7Z" fill="#2a4739" opacity=".66" />
          <path d="M0 1Q-2-6 3-17" fill="none" stroke="#826546" strokeWidth="2.4" />
          <path d="M3-17Q-9-25-13-15Q-5-20 3-17Q-9-17-10-7Q-4-12 3-17Q0-6 7-5Q5-11 3-17Q11-21 17-10Q16-19 3-17Q11-25 15-22Q12-29 3-17Z" fill="#557b49" stroke="#365c42" strokeWidth=".65" />
          <path d="M-10-17Q-3-22 3-17Q8-23 13-23M3-17Q9-17 14-14M3-17Q-1-15-4-10" fill="none" stroke="#b1b66b" strokeWidth="1.05" />
        </g>
        <g id={name("villa")}>
          <path d="M-10-4H8L16 1V9H-11Z" fill="#79875b" stroke="#99a371" strokeWidth=".65" />
          <path d="M-10 1H12L23 8 16 11 3 9-9 6Z" fill="#233b32" opacity=".58" />
          <path d="M-7-9H7V5H-7Z" fill="currentColor" />
          <path d="m7-9 6-3V1L7 5Z" fill="#9c8e77" />
          <path d="M-9-8 0-17 8-15 14-12 7-7Z" fill={paint("roof")} />
          <path d="m0-17 7 10 7-5-6-3Z" fill="#354750" />
          <path d="m-9-8 9-9 8 2m-17 7 16 1 7-5" fill="none" stroke="#adb0a4" strokeWidth=".7" />
          <path d="m-5-10 5-5m-2 5 4-4m-3 4 4-3m4 4 4-3" fill="none" stroke="#a4ada3" strokeWidth=".45" />
          <path d="M-5-5h3v4h-3zm7 0h3v4H2zM-5 1h3v3h-3zm6 0h3v4H1zM9-6l2-1v4l-2 1Z" fill="#484f4e" />
          <path d="M-5-4h2m5 0h2M1 2h2" stroke="#f6cb84" strokeWidth=".75" />
          <path d="M-7 5H7M-6-.2H6" stroke="#f4e6c4" strokeWidth=".65" />
          <path d="M-1 6v3h5" fill="none" stroke="#c9be9b" strokeWidth="1.1" />
        </g>
        <g id={name("town")}>
          <path d="M-8 2H9L18 7H-5Z" fill="#2c4136" opacity=".7" />
          <path d="M-7-14H6V5H-7Z" fill="currentColor" />
          <path d="m6-14 5-4V1L6 5Z" fill="#9c896c" />
          <path d="M-8-13-2-20 7-22 12-18 6-13Z" fill={paint("roof")} />
          <path d="m-2-20 8 7 6-5-5-4Z" fill="#394953" />
          <path d="m-8-13 6-7 9-2" fill="none" stroke="#b2a895" strokeWidth=".7" />
          <path d="M-5-10h3v4h-3zm6 0h3v4H1zM-5-4h3v3h-3zm6 0h3v3H1zM-5 2h8v3h-8z" fill="#464d4a" />
          <path d="M-6-1h11l2 2H-7Z" fill="#9d624c" /><path d="M-5-9h2m4 0h2M-4 3h5" stroke="#e9ba72" strokeWidth=".7" />
        </g>
        <g id={name("lamp")}>
          <circle r="3.4" fill="#f2af63" opacity=".22" />
          <path d="m0 0 3 1.5" stroke="#3e4638" strokeWidth="1.1" />
          <circle r="1.55" fill="#edb76c" /><circle cx="-.45" cy="-.45" r=".65" fill="#fff0b8" />
        </g>
        <g id={name("boat")}>
          <path d="M-7 7Q0 12 7 7M-5 12Q0 15 5 12" fill="none" stroke="#8dd4c7" strokeWidth=".8" opacity=".7" />
          <path d="M-4 6-4-4Q-2-8 0-10Q3-7 4-4V6Q0 8-4 6Z" fill="#173f53" stroke="#d2dfca" strokeWidth=".8" />
          <path d="M-2 5V-3L0-7 2-3V5Z" fill="#f8e6bc" /><path d="M-1-2H1V2H-1Z" fill="#5c7880" />
        </g>
        <g id={name("umbrella")}>
          <ellipse cx="2" cy="2" rx="4.5" ry="3" fill="#72664d" opacity=".48" />
          <path d="M-4 0-2-4 2-4 4 0 2 3H-2Z" fill="#f0dcaa" />
          <path d="M0-1 2-4 4 0 2 3Z" fill="#c09156" />
        </g>
      </defs>

      <rect width="1000" height="1400" fill={paint("land")} />
      <path d="M0 41Q222 54 350 122T661 111L796 59M0 76Q221 83 344 144T660 142L782 104M5 544Q74 529 128 546M16 995Q204 942 267 995M46 1325Q160 1310 255 1334T463 1330"
        fill="none" stroke="#a0a475" strokeOpacity=".34" strokeWidth="1.4" />
      {meadows.map(d => <g key={d}><path d={d} fill={paint("lawn")} stroke="#354f40" strokeWidth="2" /><path d={d} fill={paint("grass")} /></g>)}
      <rect width="1000" height="1400" fill={paint("grass")} />
      <path d={park} fill={paint("lawn")} stroke="#385847" strokeWidth="4" />
      <path d={park} fill={paint("grass")} />

      <path d={lagoon} fill="#363f35" stroke="#2d473a" strokeWidth="22" />
      <path d={lagoon} fill={paint("lagoon-depth")} stroke="#bc9f73" strokeWidth="13" />
      <path d={coast} fill={paint("coast-depth")} stroke="#bea57c" strokeWidth="13" />
      <g clipPath={paint("lagoon-clip")}>
        <path d={lagoon} fill="none" stroke="#68ae99" strokeWidth="17" />
        <path d={lagoon} fill="none" stroke="#acd5b7" strokeWidth="6" />
        <path d={lagoon} fill="none" stroke="#ecdfb9" strokeWidth="2" />
        <path d="M163 837C170 777 222 755 218 670S276 547 346 560 424 575 495 552 631 552 652 600Q677 641 658 678M167 888Q190 940 274 945T455 973Q572 1004 641 920M660 788Q692 863 645 909" fill="none" stroke="#6ac0ad" strokeWidth="1.5" opacity=".67" />
        <path d="M229 782Q259 722 254 673T310 598Q360 583 427 610M539 581Q609 578 628 621T621 700M614 812Q620 868 568 902T452 923M290 886Q219 885 207 848" fill="none" stroke="#58a59c" strokeWidth="1.25" opacity=".56" />
        <rect width="1000" height="1400" fill={paint("water-lines")} />
      </g>
      <g clipPath={paint("coast-clip")}>
        <path d={coast} fill="none" stroke="#72b3a1" strokeWidth="24" /><path d={coast} fill="none" stroke="#c5d7b6" strokeWidth="6" />
        <path d="M876 32Q874 100 914 148T928 287M927 363Q913 461 939 509L981 601M986 768Q916 868 946 951T973 1148M968 1220Q930 1283 938 1362" fill="none" stroke="#8acbbb" strokeWidth="1.4" opacity=".62" />
        <rect width="1000" height="1400" fill={paint("water-lines")} />
      </g>

      <path d={island} fill={paint("lawn")} stroke="#51ab9d" strokeWidth="19" />
      <path d={island} fill={paint("lawn")} stroke="#92c1a7" strokeWidth="11" />
      <path d={island} fill={paint("grass")} stroke="#edd4a1" strokeWidth="7" />
      <path d={island} fill="none" stroke="#a9926a" strokeWidth="1.4" />
      <path d="M321 697Q345 673 371 666M484 660Q524 665 547 681M583 719Q594 744 583 772M553 823Q535 844 505 855M467 874Q444 878 422 872M381 859Q359 851 339 838M309 800Q302 786 308 763"
        fill="none" stroke="#d0e4bf" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M344 711Q370 717 397 707L395 735 342 739ZM418 706Q447 696 472 696L466 733 418 733ZM496 692Q535 695 551 720L544 743 504 738ZM345 774 399 769 399 788 346 795ZM455 799 485 801 500 830 457 844ZM358 802Q374 793 407 799L418 828Q389 830 358 815Z"
        fill="#7f945e" stroke="#4e6f50" strokeWidth="1.3" />
      <path d="M339 692Q390 656 460 665T560 706M576 757Q566 824 484 855T350 832" fill="none" stroke="#d2c68d" strokeWidth="2.1" strokeLinecap="round" />

      {avenues.map(d => <g key={d} fill="none" strokeLinejoin="round">
        <path d={d} stroke="#263e36" strokeWidth="19" />
        <path d={d} stroke="#a29779" strokeWidth="14" />
        <path d={d} stroke="#d1bd92" strokeWidth="11" />
        <path d={d} stroke="#595b53" strokeWidth="8.5" />
        <path d={d} stroke="#d1c29b" strokeWidth=".8" strokeDasharray="4 6" />
      </g>)}
      <g fill="none">
        <path d="M79 788 328 756M572 756 786 718" stroke="#233c38" strokeWidth="19" transform="translate(4 5)" opacity=".65" />
        <path d="M79 788 328 756M572 756 786 718" stroke="#e1c593" strokeWidth="14" />
        <path d="M79 788 328 756M572 756 786 718" stroke="#636159" strokeWidth="9" />
        <path d="M79 788 328 756M572 756 786 718" stroke="#e2caa0" strokeWidth=".9" strokeDasharray="5 7" />
        <path d="M145 774l166-22m-164 32 166-22m272-14 103-18m-101 28 103-18" stroke="#e9d4a9" strokeWidth="1.25" />
      </g>
      {streets.map(d => <g key={d} fill="none" strokeLinejoin="round">
        <path d={d} stroke="#ab9e78" strokeWidth="9" /><path d={d} stroke="#d8c79c" strokeWidth="7" /><path d={d} stroke="#64665a" strokeWidth="4.4" />
      </g>)}

      <path d={resort} fill={paint("pavers")} stroke="#314f3f" strokeWidth="6" />
      <path d={mainPool} fill={paint("pool")} stroke="#f3e2b6" strokeWidth="5.5" />
      <path d="M179 398Q201 383 229 396L271 416Q293 429 282 442M180 421Q194 428 210 423M237 429l17 8m10-13 9 6" fill="none" stroke="#c5fff0" strokeWidth="1.35" opacity=".83" />
      <path d="M208 449Q221 438 239 450T246 466H220Q203 467 208 449Z" fill={paint("pool")} stroke="#e9d8ac" strokeWidth="3" />
      <path d="M186 382 178 398M192 379l-9 16m17-19-8 16m81 62 7-8m-2 9 7-10" fill="none" stroke="#f5e2b9" strokeWidth="1" />
      <path d="M152 411Q146 435 170 447L196 452M248 380Q277 387 295 405" fill="none" stroke="#688858" strokeWidth="6" strokeLinecap="round" />
      {[[162, 402], [157, 428], [171, 442], [194, 451], [259, 463], [288, 457], [308, 431], [296, 405], [264, 386], [216, 371], [182, 380]].map(([x, y]) => (
        <use key={x} href={ref("umbrella")} transform={`translate(${x} ${y})`} />
      ))}

      <path d="M855 270 897 264 904 290 922 291 925 314 904 319 902 348 853 349Z" fill={paint("pavers")} stroke="#dac39b" strokeWidth="3" />
      <path d="m899 351 55-8 1 8-56 8zm2 17 34-3 1 6-36 4z" fill={paint("deck")} stroke="#dfc09a" strokeWidth="1.4" />
      <path d="M862 281h28m-28 52h28" stroke="#7b8d5c" strokeWidth="6" strokeLinecap="round" />
      <path d="M887 313 917 319 927 326 914 331 891 322Z" fill="#6c6956" opacity=".7" />
      <ellipse cx="889" cy="315" rx="13" ry="7" fill="#847b63" stroke="#f0d6aa" strokeWidth="2" />
      <path d="M882 312 885 282H893L897 312Q890 318 882 312Z" fill="#f1dfbd" />
      <path d="M891 282h2l4 30-5 2Z" fill="#b09b79" />
      <path d="m884 293 10 1 1 6-12-1Z" fill="#a85d49" />
      <path d="M883 275h12v10q-6 4-12 0Z" fill="#435457" stroke="#ead0a2" strokeWidth="1.5" />
      <path d="M887 277h4v7h-4z" fill="#ffdf8f" />
      <path d="m881 276 8-10 8 10Z" fill="#a66a51" stroke="#dfaf7c" strokeWidth="1" />
      <path d="M889 266v-4" stroke="#efd2a0" strokeWidth="1.2" />

      <path d="M804 1048Q842 1042 860 1071T873 1133Q853 1162 824 1142T816 1098Q829 1078 859 1084M798 1169Q821 1183 857 1174" fill="none" stroke="#4c6347" strokeWidth="9" />
      <path d="M804 1048Q842 1042 860 1071T873 1133Q853 1162 824 1142T816 1098Q829 1078 859 1084M798 1169Q821 1183 857 1174" fill="none" stroke="#c5b98f" strokeWidth="5" />
      <path d="M689 1058Q705 1038 751 1044L777 1050 775 1068 693 1069Z" fill={paint("pavers")} stroke="#d0bf97" strokeWidth="2" />
      <ellipse cx="733" cy="1056" rx="11" ry="6" fill={paint("pool")} stroke="#eee1bc" strokeWidth="2" />
      <path d="M835 1108Q850 1090 861 1104T853 1134Q837 1137 833 1123Z" fill={paint("pool")} stroke="#aab88c" strokeWidth="3" />
      <path d="M840 1113q8-10 15-7m-9 18 8-3" fill="none" stroke="#a9e0ca" strokeWidth="1" />

      <path d="M438 752 459 753 470 772 456 790 436 781 429 765Z" fill={paint("pavers")} stroke="#e4ce9c" strokeWidth="1.8" />
      <ellipse cx="450" cy="772" rx="9.5" ry="6.5" fill={paint("pool")} stroke="#f3e0b7" strokeWidth="1.75" />
      <path d="M447 771l4-3 3 3m-4 2v-8" stroke="#d0f2dc" strokeWidth=".9" fill="none" />
      <path d="M367 722h16m48 0h27m65 4 23 9m-177 54 20-2m79 26 19-3m32-1 18-10" stroke="#9fb476" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M353 770h14v7h-14zm164-3 15-2 1 6-15 2zm-91 47 11 3-2 6-11-3z" fill={paint("pool")} stroke="#dfd9af" strokeWidth="1" />

      {groves.map(([x, y, columns, lines, step]) => (
        <g key={`${x}-${y}`}>
          {Array.from({ length: columns * lines }, (_, i) => {
            const column = i % columns;
            const line = Math.floor(i / columns);
            const dx = (i * 17 + x) % 19 - 9;
            const dy = (i * 11 + y) % 13 - 6;
            const size = .53 + ((i * 7 + y) % 11) * .055;
            return <use key={i} href={ref("tree")} transform={`translate(${x + column * step + dx + (line % 2) * 7} ${y + line * step * .77 + dy}) scale(${size})`} />;
          })}
        </g>
      ))}
      {rows(villas, "villa")}
      {rows(townhouses, "town")}

      {[[144, 371], [151, 393], [156, 448], [180, 460], [246, 473], [277, 469], [308, 450], [310, 405], [263, 377], [208, 363], [177, 374],
        [331, 723], [326, 770], [341, 818], [383, 846], [409, 849], [469, 848], [501, 834], [545, 804], [570, 768], [573, 730], [534, 688],
        [410, 730], [405, 793], [482, 787], [491, 728], [443, 753], [861, 289], [861, 325], [892, 340], [813, 1059], [854, 1147]].map(([x, y], i) => (
        <use key={`${x}-${y}`} href={ref("palm")} transform={`translate(${x} ${y}) scale(${.69 + (i % 4) * .09})`} />
      ))}

      {[[153, 772], [184, 768], [215, 764], [246, 760], [277, 756], [307, 752], [590, 746], [620, 741], [650, 735], [680, 729],
        [346, 752], [377, 749], [407, 752], [478, 771], [514, 774], [548, 764], [430, 798], [447, 834], [413, 715],
        [143, 275], [157, 296], [205, 327], [250, 342], [295, 353], [340, 358], [357, 443], [385, 429],
        [652, 260], [683, 260], [714, 260], [746, 260], [778, 260], [811, 260], [842, 260], [874, 259],
        [655, 351], [686, 353], [721, 353], [751, 353], [783, 353], [813, 353], [846, 353], [872, 353],
        [597, 1124], [631, 1124], [662, 1124], [697, 1124], [731, 1124], [759, 1124], [787, 1124], [639, 1167], [675, 1167], [710, 1167], [745, 1167], [777, 1167],
        [61, 1072], [111, 1053], [160, 1040], [207, 1027], [258, 1025], [312, 1030], [361, 1043], [414, 1055], [464, 1057],
        [101, 345], [113, 302], [143, 246], [183, 226], [227, 214], [272, 215], [315, 228], [352, 254]].map(([x, y]) => (
        <use key={`${x}-${y}`} href={ref("lamp")} x={x} y={y} />
      ))}

      <g fill="none" stroke="#d7bc8e" strokeWidth="1.7">
        <path d="M355 831 324 875 296 867 300 860 321 867 349 830Z" fill={paint("deck")} />
        <path d="m562 814 21 16 15-13 5 5-20 19-25-20Z" fill={paint("deck")} />
      </g>
      {[[298, 855, -30], [311, 878, 76], [602, 812, 44], [252, 699, 23], [559, 606, -72], [492, 924, 56], [936, 345, -83], [960, 450, 152], [963, 853, 8], [241, 895, -52]].map(([x, y, angle], i) => (
        <use key={x} href={ref("boat")} transform={`translate(${x} ${y}) rotate(${angle}) scale(${i < 3 ? .75 : 1})`} />
      ))}

      <rect width="1000" height="1400" fill={paint("vignette")} />
      <g transform="translate(80 82)" stroke="#d8c295" strokeWidth="1" fill="none">
        <circle r="31" strokeOpacity=".7" /><circle r="26" strokeOpacity=".45" strokeDasharray="1 3" />
        <path d="M0-40 7-7 33 0 7 7 0 35-7 7-33 0-7-7Z" fill="#243e39" />
        <path d="M0-40V0L-7-7ZM33 0H0l7-7ZM0 35V0l7 7ZM-33 0H0l-7 7Z" fill="#ddc492" />
        <path d="m-18-18 4 10m32-10-10 4m10 32-4-10m-32 10 10-4" strokeOpacity=".76" /><circle r="3.5" fill="#ecd5a7" />
      </g>
    </svg>
  );
}
