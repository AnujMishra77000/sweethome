#!/usr/bin/env bash
set -euo pipefail

OUT_DIR="$(cd "$(dirname "$0")" && pwd)"

create_premium_scene() {
  local file="$1"
  local skyA="$2"
  local skyB="$3"
  local hillA="$4"
  local hillB="$5"
  local accent="$6"
  local title="$7"
  local subtitle="$8"
  local chip="$9"

  cat > "$OUT_DIR/$file" <<SVG
<svg width="2000" height="1200" viewBox="0 0 2000 1200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="$title">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="$skyA"/>
      <stop offset="100%" stop-color="$skyB"/>
    </linearGradient>
    <linearGradient id="ground1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="$hillA"/>
      <stop offset="100%" stop-color="$hillB"/>
    </linearGradient>
    <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.97"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.9"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#fff6ad" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#fff6ad" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grain" width="36" height="36" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="5" r="1.2" fill="#ffffff" opacity="0.18"/>
      <circle cx="21" cy="14" r="1.1" fill="#ffffff" opacity="0.18"/>
      <circle cx="30" cy="28" r="1.1" fill="#ffffff" opacity="0.14"/>
    </pattern>
    <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#2b4f47" flood-opacity="0.2"/>
    </filter>
  </defs>

  <rect width="2000" height="1200" fill="url(#sky)"/>
  <rect width="2000" height="1200" fill="url(#grain)"/>
  <circle cx="1630" cy="190" r="210" fill="url(#sun)"/>

  <g fill="#ffffff" opacity="0.9">
    <ellipse cx="280" cy="195" rx="88" ry="42"/>
    <ellipse cx="356" cy="183" rx="62" ry="34"/>
    <ellipse cx="230" cy="181" rx="54" ry="31"/>
    <ellipse cx="1110" cy="130" rx="72" ry="34"/>
    <ellipse cx="1172" cy="119" rx="52" ry="30"/>
    <ellipse cx="1058" cy="122" rx="48" ry="27"/>
  </g>

  <path d="M0 830 Q340 720 670 800 T1360 790 T2000 860 V1200 H0 Z" fill="url(#ground1)"/>
  <path d="M0 930 Q300 860 640 920 T1280 910 T2000 970 V1200 H0 Z" fill="#8be084" opacity="0.92"/>

  <g opacity="0.95">
    <rect x="120" y="500" width="24" height="265" rx="10" fill="#5a9a56"/>
    <circle cx="132" cy="452" r="74" fill="#79c96b"/>
    <circle cx="88" cy="487" r="45" fill="#6ebf63"/>
    <circle cx="174" cy="492" r="42" fill="#6ab95f"/>

    <rect x="1780" y="530" width="22" height="248" rx="10" fill="#5a9a56"/>
    <circle cx="1791" cy="488" r="72" fill="#76c76a"/>
    <circle cx="1754" cy="520" r="43" fill="#6dbf62"/>
    <circle cx="1821" cy="524" r="39" fill="#6aba60"/>
  </g>

  <g>
    <path d="M1460 780 C1510 700 1600 700 1660 760 C1690 790 1690 840 1664 866 C1608 926 1492 912 1450 846 C1438 828 1444 802 1460 780 Z" fill="#f7cc8d" opacity="0.95"/>
    <circle cx="1664" cy="760" r="18" fill="#f7cc8d"/>
    <circle cx="1654" cy="754" r="4" fill="#38554c"/>
    <path d="M1494 780 Q1546 760 1598 786" stroke="#d08a56" stroke-width="10" fill="none" stroke-linecap="round"/>
  </g>

  <g>
    <ellipse cx="260" cy="865" rx="86" ry="64" fill="#8cc7ef"/>
    <circle cx="332" cy="836" r="36" fill="#8cc7ef"/>
    <circle cx="346" cy="830" r="5" fill="#355553"/>
    <rect x="208" y="902" width="32" height="42" rx="12" fill="#6ca8d2"/>
    <rect x="272" y="902" width="32" height="42" rx="12" fill="#6ca8d2"/>
  </g>

  <g filter="url(#softShadow)">
    <rect x="430" y="230" width="1160" height="650" rx="62" fill="url(#panel)"/>
    <rect x="470" y="270" width="1080" height="570" rx="50" fill="#ffffff" opacity="0.9"/>
    <rect x="530" y="332" width="210" height="52" rx="26" fill="$accent"/>
    <text x="575" y="366" font-family="Nunito, Arial, sans-serif" font-size="25" font-weight="800" fill="#ffffff">$chip</text>

    <text x="540" y="480" font-family="Baloo 2, Nunito, Arial, sans-serif" font-size="98" font-weight="800" fill="#1f5a4a">$title</text>
    <text x="540" y="555" font-family="Nunito, Arial, sans-serif" font-size="42" font-weight="700" fill="#31695a">$subtitle</text>

    <rect x="540" y="616" width="360" height="72" rx="36" fill="$accent" opacity="0.95"/>
    <text x="612" y="661" font-family="Nunito, Arial, sans-serif" font-size="34" font-weight="800" fill="#ffffff">Book a Visit</text>

    <g opacity="0.24" fill="$accent">
      <circle cx="1460" cy="750" r="70"/>
      <circle cx="1388" cy="708" r="36"/>
      <circle cx="1498" cy="676" r="42"/>
    </g>
  </g>
</svg>
SVG
}

create_premium_avatar() {
  local file="$1"
  local bg1="$2"
  local bg2="$3"
  local hair="$4"
  local shirt="$5"
  local accent="$6"
  local name="$7"

  cat > "$OUT_DIR/$file" <<SVG
<svg width="980" height="1200" viewBox="0 0 980 1200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="$name">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="$bg1"/>
      <stop offset="100%" stop-color="$bg2"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="16" flood-color="#244843" flood-opacity="0.18"/>
    </filter>
  </defs>
  <rect width="980" height="1200" rx="46" fill="url(#bg)"/>

  <g filter="url(#shadow)">
    <ellipse cx="490" cy="1058" rx="260" ry="88" fill="#c8ebb3" opacity="0.85"/>

    <circle cx="490" cy="350" r="182" fill="#ffd8b5"/>
    <ellipse cx="490" cy="252" rx="206" ry="138" fill="$hair"/>
    <ellipse cx="330" cy="330" rx="42" ry="62" fill="$hair"/>
    <ellipse cx="650" cy="330" rx="42" ry="62" fill="$hair"/>

    <circle cx="420" cy="360" r="14" fill="#2d4b45"/>
    <circle cx="560" cy="360" r="14" fill="#2d4b45"/>
    <path d="M430 444 Q490 486 550 444" stroke="#db8e76" stroke-width="13" fill="none" stroke-linecap="round"/>

    <rect x="304" y="552" width="372" height="430" rx="178" fill="$shirt"/>
    <rect x="392" y="532" width="196" height="100" rx="48" fill="#ffd8b5"/>

    <circle cx="306" cy="760" r="58" fill="#ffd8b5"/>
    <circle cx="674" cy="760" r="58" fill="#ffd8b5"/>

    <rect x="362" y="820" width="256" height="126" rx="26" fill="#ffffff" opacity="0.9"/>
    <rect x="380" y="840" width="220" height="16" rx="8" fill="$accent" opacity="0.35"/>
    <rect x="380" y="872" width="180" height="16" rx="8" fill="$accent" opacity="0.3"/>
    <rect x="380" y="904" width="205" height="16" rx="8" fill="$accent" opacity="0.25"/>

    <text x="490" y="1128" text-anchor="middle" font-family="Baloo 2, Nunito, Arial, sans-serif" font-size="46" font-weight="800" fill="#2f6152">$name</text>
  </g>
</svg>
SVG
}

# Hero
create_premium_scene "hero-1.svg" "#e8fff4" "#c9f7de" "#6dcf7a" "#95e28d" "#6ebd6f" "Tiny Jungle Explorers" "Warm, safe, and playful preschool moments" "Admissions Open"
create_premium_scene "hero-2.svg" "#e8f7ff" "#cfeeff" "#67b9ea" "#90d3ff" "#5ba8df" "Bright Happy Classrooms" "Hands-on activities and joyful learning" "Activity Based"
create_premium_scene "hero-3.svg" "#fff6eb" "#ffeac9" "#efb463" "#f8cf85" "#f09f4e" "Grow With Confidence" "Caring mentors for every little learner" "Parent Trusted"

# Section / page visuals
create_premium_scene "about-campus.svg" "#ecfff5" "#d5f7df" "#73cc75" "#9ce798" "#68be6b" "About Our Preschool" "A nature-friendly home for early childhood" "Our Story"
create_premium_scene "safety-campus.svg" "#edf8ff" "#d8edff" "#6bb0e4" "#98cff5" "#5d9fda" "Safe and Hygienic Campus" "Secure routines, clean spaces, trusted care" "Safety First"
create_premium_scene "page-admissions.svg" "#edfff2" "#d6f7d8" "#71ca72" "#a0e99d" "#65bb67" "Admissions Open" "Simple process for families" "2026-27"
create_premium_scene "page-programs.svg" "#eef8ff" "#d8edff" "#69b4e8" "#98d3ff" "#5da5de" "Programs by Age" "Structured, playful growth paths" "Class Details"
create_premium_scene "page-gallery.svg" "#fff8ef" "#ffe9c9" "#f0b76a" "#ffd68f" "#e8a154" "Gallery Highlights" "Moments of joy and discovery" "Campus Life"
create_premium_scene "page-contact.svg" "#f8f1ff" "#e7d8ff" "#b097e9" "#c9b5f5" "#a285e2" "Contact Our Team" "Book a visit and speak with admissions" "We Are Here"

# Programs
create_premium_scene "program-1.svg" "#edfff1" "#d8f8dc" "#73cc75" "#a1e89d" "#6abf6d" "Play Group" "Sensory play and happy routines" "2-3 Years"
create_premium_scene "program-2.svg" "#edf8ff" "#d7ecff" "#67b2e5" "#99d4ff" "#5ea7df" "Nursery" "Language and social growth" "3-4 Years"
create_premium_scene "program-3.svg" "#fff8ef" "#ffebcf" "#f1b86a" "#ffd591" "#eda65a" "Junior KG" "Foundations through activity" "4-5 Years"
create_premium_scene "program-4.svg" "#f5f0ff" "#e5dbff" "#ac94e7" "#c8b7f5" "#9f84df" "Senior KG" "School readiness and confidence" "5-6 Years"
create_premium_scene "program-5.svg" "#ecfff9" "#d3f7eb" "#56c5a0" "#89e1c1" "#49b58f" "Daycare" "Nurturing care beyond school hours" "2-8 Years"

# Activities
create_premium_scene "activity-1.svg" "#effff4" "#d9f8dd" "#74cc76" "#a3e9a0" "#6abe6a" "Jungle Carnival" "Costumes, songs, and celebrations" "Annual"
create_premium_scene "activity-2.svg" "#edf8ff" "#d6ecff" "#68b3e6" "#99d4ff" "#5ea5dd" "Sports and Splash" "Team play and movement fun" "Outdoor"
create_premium_scene "activity-3.svg" "#fff8ef" "#ffe9cd" "#f1b86a" "#ffd793" "#eda65a" "Art and Craft" "Creativity with colors and shapes" "Creative"
create_premium_scene "activity-4.svg" "#f4f0ff" "#e3d9ff" "#aa91e8" "#c5b3f5" "#9d83df" "Story Circle" "Language and imagination time" "Language"
create_premium_scene "activity-5.svg" "#fff1f7" "#ffd9ea" "#ef90ba" "#f8b1d1" "#e67fb0" "Festival Week" "Culture and joyful participation" "Celebration"
create_premium_scene "activity-6.svg" "#edfff9" "#d3f6ea" "#56c49f" "#88dfbf" "#4ab48f" "Garden Explorers" "Learning with nature" "Nature"

# Gallery
create_premium_scene "gallery-1.svg" "#edfff2" "#d7f8db" "#74cc76" "#a3e8a0" "#6abf6b" "Storytime Smiles" "Classroom joy" "Classroom"
create_premium_scene "gallery-2.svg" "#edf8ff" "#d7ecff" "#68b2e6" "#98d3ff" "#5ea6dd" "Nature Walk" "Outdoor discovery" "Outdoor"
create_premium_scene "gallery-3.svg" "#fff8ef" "#ffe9ce" "#f1b76a" "#ffd592" "#eda55a" "Color Splash" "Creative art corner" "Art"
create_premium_scene "gallery-4.svg" "#f5f0ff" "#e4d9ff" "#ab93e7" "#c7b6f5" "#9f84df" "Annual Stage" "Events and performances" "Events"
create_premium_scene "gallery-5.svg" "#edfff9" "#d5f7ec" "#57c4a1" "#8adfc1" "#4bb48f" "Learning Nook" "Guided classroom activity" "Classroom"
create_premium_scene "gallery-6.svg" "#fff1f7" "#ffd8e9" "#ef90ba" "#f8afd0" "#e67eb0" "Butterfly Garden" "Nature play" "Outdoor"
create_premium_scene "gallery-7.svg" "#eff5ff" "#dbe8ff" "#6f9fe6" "#9fc0f2" "#658fdb" "Clay Modelling" "Fine motor fun" "Art"
create_premium_scene "gallery-8.svg" "#fff8ef" "#ffe9cf" "#f2b96c" "#ffd792" "#eda65a" "Graduation Day" "Proud little achievers" "Events"
create_premium_scene "gallery-9.svg" "#eefff3" "#d7f7dd" "#75cc77" "#a2e8a0" "#6bbf6b" "Circle Learning" "Interactive sessions" "Classroom"
create_premium_scene "gallery-10.svg" "#eef8ff" "#d8ecff" "#6ab3e6" "#9ad4ff" "#60a7de" "Outdoor Play" "Energy and teamwork" "Outdoor"
create_premium_scene "gallery-11.svg" "#fff2f8" "#ffdceb" "#ef96bc" "#f8b2d1" "#e784b1" "Rainbow Painting" "Creative confidence" "Art"
create_premium_scene "gallery-12.svg" "#f5f0ff" "#e4d9ff" "#ac94e8" "#c9b8f5" "#a084df" "Family Day" "Parents and children together" "Events"

# Staff avatars
create_premium_avatar "teacher-1.svg" "#ecfff5" "#d7f5e8" "#5d4a3d" "#95d8ad" "#58b478" "Aarohi Sharma"
create_premium_avatar "teacher-2.svg" "#edf8ff" "#d6ecff" "#3f3229" "#8ec7f1" "#5aa4da" "Meera Joseph"
create_premium_avatar "teacher-3.svg" "#fff8ef" "#ffe8d2" "#4a3830" "#f0b58f" "#d88d61" "Ridhima Patel"
create_premium_avatar "teacher-4.svg" "#f5f0ff" "#e5dbff" "#3d2f2a" "#c9afea" "#a489d3" "Neha Menon"
