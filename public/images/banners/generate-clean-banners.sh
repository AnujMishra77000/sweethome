#!/usr/bin/env bash
set -euo pipefail

OUT_DIR="$(cd "$(dirname "$0")" && pwd)"

create_clean_banner() {
  local file="$1"
  local sky_top="$2"
  local sky_bottom="$3"
  local hill1="$4"
  local hill2="$5"
  local leaf="$6"

  cat > "$OUT_DIR/$file" <<SVG
<svg width="2000" height="1200" viewBox="0 0 2000 1200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Preschool jungle themed background">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="$sky_top"/>
      <stop offset="100%" stop-color="$sky_bottom"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#fff9b9" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#fff9b9" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="$hill1"/>
      <stop offset="100%" stop-color="$hill2"/>
    </linearGradient>
    <pattern id="grain" width="40" height="40" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="8" r="1.3" fill="#ffffff" opacity="0.14"/>
      <circle cx="23" cy="17" r="1.2" fill="#ffffff" opacity="0.14"/>
      <circle cx="32" cy="30" r="1.2" fill="#ffffff" opacity="0.1"/>
    </pattern>
  </defs>

  <rect width="2000" height="1200" fill="url(#sky)"/>
  <rect width="2000" height="1200" fill="url(#grain)"/>
  <circle cx="1650" cy="170" r="220" fill="url(#sunGlow)"/>

  <g fill="#ffffff" opacity="0.9">
    <ellipse cx="240" cy="180" rx="88" ry="42"/>
    <ellipse cx="314" cy="166" rx="60" ry="34"/>
    <ellipse cx="184" cy="170" rx="52" ry="30"/>

    <ellipse cx="1080" cy="120" rx="75" ry="36"/>
    <ellipse cx="1143" cy="108" rx="53" ry="30"/>
    <ellipse cx="1028" cy="112" rx="48" ry="27"/>
  </g>

  <path d="M0 840 Q340 740 690 820 T1400 800 T2000 860 V1200 H0 Z" fill="url(#g1)"/>
  <path d="M0 940 Q320 880 640 930 T1320 915 T2000 980 V1200 H0 Z" fill="#89df82" opacity="0.88"/>

  <g opacity="0.94">
    <rect x="95" y="500" width="22" height="260" rx="10" fill="#5da15a"/>
    <circle cx="106" cy="454" r="74" fill="#75c96c"/>
    <circle cx="66" cy="487" r="44" fill="#6ec063"/>
    <circle cx="145" cy="492" r="40" fill="#6abc5f"/>

    <rect x="1845" y="530" width="22" height="250" rx="10" fill="#5da15a"/>
    <circle cx="1856" cy="488" r="72" fill="#76c96d"/>
    <circle cx="1820" cy="520" r="43" fill="#6fc164"/>
    <circle cx="1888" cy="525" r="39" fill="#6bbb60"/>
  </g>

  <g fill="$leaf" opacity="0.35">
    <ellipse cx="1520" cy="780" rx="70" ry="42" transform="rotate(-15 1520 780)"/>
    <ellipse cx="1610" cy="835" rx="58" ry="36" transform="rotate(18 1610 835)"/>
    <ellipse cx="1435" cy="862" rx="56" ry="34" transform="rotate(-20 1435 862)"/>
  </g>

  <g opacity="0.85">
    <ellipse cx="300" cy="880" rx="80" ry="62" fill="#8ec8ef"/>
    <circle cx="367" cy="853" r="33" fill="#8ec8ef"/>
    <circle cx="379" cy="847" r="5" fill="#355553"/>
    <rect x="249" y="914" width="30" height="40" rx="10" fill="#6fa8d2"/>
    <rect x="309" y="914" width="30" height="40" rx="10" fill="#6fa8d2"/>
  </g>

  <g opacity="0.84">
    <path d="M1435 805 C1482 735 1580 732 1640 789 C1668 816 1672 862 1646 889 C1584 953 1466 943 1424 873 C1410 850 1416 825 1435 805 Z" fill="#f8cd8d"/>
    <circle cx="1643" cy="789" r="17" fill="#f8cd8d"/>
    <circle cx="1634" cy="784" r="4" fill="#3d5950"/>
    <path d="M1468 812 Q1522 790 1572 816" stroke="#d28d57" stroke-width="9" fill="none" stroke-linecap="round"/>
  </g>
</svg>
SVG
}

create_clean_banner "home-1.svg" "#eafff4" "#d5f6df" "#70cf79" "#9ae391" "#66c47f"
create_clean_banner "home-2.svg" "#ebf8ff" "#d6edff" "#66b7e9" "#95d3ff" "#5ca8de"
create_clean_banner "home-3.svg" "#fff7ec" "#ffe9cc" "#f2b668" "#ffd58e" "#f0a65c"

create_clean_banner "admissions.svg" "#edfff2" "#d7f7dc" "#71cb74" "#9de697" "#69be6f"
create_clean_banner "programs.svg" "#edf8ff" "#d9edff" "#69b3e8" "#98d3ff" "#5ea8de"
create_clean_banner "gallery.svg" "#fff8ef" "#ffeace" "#f1b86b" "#ffd592" "#eda65b"
create_clean_banner "contact.svg" "#f7f1ff" "#e6d9ff" "#ad94e7" "#c7b6f5" "#a185df"
