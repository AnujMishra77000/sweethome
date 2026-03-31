#!/usr/bin/env bash
set -euo pipefail

OUT_DIR="$(cd "$(dirname "$0")" && pwd)"

create_scene() {
  local file="$1"
  local c1="$2"
  local c2="$3"
  local c3="$4"
  local title="$5"
  local subtitle="$6"

  cat > "$OUT_DIR/$file" <<SVG
<svg width="1600" height="1000" viewBox="0 0 1600 1000" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="$title">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="$c1"/>
      <stop offset="100%" stop-color="$c2"/>
    </linearGradient>
    <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="$c3" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#6ec663" stop-opacity="0.9"/>
    </linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8"/>
    </filter>
  </defs>

  <rect width="1600" height="1000" fill="url(#bg)"/>
  <circle cx="1300" cy="170" r="120" fill="#fff59f" opacity="0.85"/>
  <g opacity="0.9" fill="#ffffff">
    <circle cx="240" cy="150" r="38"/>
    <circle cx="282" cy="145" r="28"/>
    <circle cx="205" cy="155" r="28"/>
    <circle cx="1080" cy="110" r="32"/>
    <circle cx="1112" cy="105" r="24"/>
    <circle cx="1048" cy="113" r="24"/>
  </g>

  <ellipse cx="420" cy="1040" rx="750" ry="320" fill="url(#hill)"/>
  <ellipse cx="1280" cy="1010" rx="640" ry="280" fill="#82d86e" opacity="0.85"/>

  <g fill="#5ca95a" opacity="0.9">
    <rect x="140" y="430" width="26" height="220" rx="10"/>
    <circle cx="153" cy="390" r="74"/>
    <circle cx="110" cy="420" r="48"/>
    <circle cx="190" cy="425" r="42"/>

    <rect x="1450" y="470" width="24" height="200" rx="10"/>
    <circle cx="1462" cy="430" r="70"/>
    <circle cx="1424" cy="462" r="44"/>
    <circle cx="1496" cy="468" r="40"/>
  </g>

  <g fill="#f68db2" opacity="0.9">
    <circle cx="720" cy="730" r="10"/>
    <circle cx="760" cy="700" r="9"/>
    <circle cx="815" cy="736" r="8"/>
    <circle cx="860" cy="710" r="10"/>
  </g>

  <g>
    <rect x="360" y="230" width="880" height="500" rx="54" fill="#ffffff" opacity="0.86"/>
    <rect x="390" y="260" width="820" height="440" rx="42" fill="#ffffff" opacity="0.95"/>
    <circle cx="485" cy="360" r="62" fill="$c3" opacity="0.22"/>
    <circle cx="1118" cy="598" r="54" fill="$c3" opacity="0.2"/>
    <text x="460" y="445" font-family="Nunito, Arial, sans-serif" font-size="84" font-weight="800" fill="#245b4a">$title</text>
    <text x="460" y="510" font-family="Nunito, Arial, sans-serif" font-size="38" font-weight="700" fill="#2c6f58">$subtitle</text>
    <rect x="460" y="560" width="330" height="64" rx="32" fill="$c3" opacity="0.88"/>
    <text x="535" y="603" font-family="Nunito, Arial, sans-serif" font-size="30" font-weight="700" fill="#ffffff">Playful Learning</text>
  </g>
</svg>
SVG
}

create_avatar() {
  local file="$1"
  local shirt="$2"
  local hair="$3"
  local accent="$4"
  local label="$5"

  cat > "$OUT_DIR/$file" <<SVG
<svg width="900" height="1100" viewBox="0 0 900 1100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="$label">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#eafcff"/>
      <stop offset="100%" stop-color="#f4fff0"/>
    </linearGradient>
  </defs>
  <rect width="900" height="1100" rx="44" fill="url(#bg)"/>
  <ellipse cx="450" cy="980" rx="240" ry="90" fill="#c8eeb8"/>
  <circle cx="450" cy="320" r="170" fill="#ffd8b7"/>
  <ellipse cx="450" cy="220" rx="185" ry="120" fill="$hair"/>
  <circle cx="385" cy="320" r="14" fill="#35504a"/>
  <circle cx="515" cy="320" r="14" fill="#35504a"/>
  <path d="M385 395 Q450 445 515 395" stroke="#de8f76" stroke-width="14" fill="none" stroke-linecap="round"/>
  <rect x="290" y="520" width="320" height="370" rx="160" fill="$shirt"/>
  <rect x="350" y="500" width="200" height="95" rx="44" fill="#ffd8b7"/>
  <circle cx="290" cy="700" r="56" fill="#ffd8b7"/>
  <circle cx="610" cy="700" r="56" fill="#ffd8b7"/>
  <rect x="290" y="845" width="320" height="24" rx="12" fill="$accent" opacity="0.45"/>
  <text x="450" y="1035" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-size="44" font-weight="800" fill="#35624f">$label</text>
</svg>
SVG
}

create_scene "hero-1.svg" "#e8fff3" "#b7f2d1" "#6ecf75" "Tiny Jungle Explorers" "Warm, safe, and playful preschool moments"
create_scene "hero-2.svg" "#e8f7ff" "#b7e8ff" "#58b5ea" "Bright Happy Classrooms" "Hands-on activities and joyful learning"
create_scene "hero-3.svg" "#fff7e8" "#ffe7b5" "#f5b157" "Grow With Confidence" "Caring mentors for every little learner"

create_scene "about-campus.svg" "#e9fff6" "#cef3da" "#7bcf73" "About Our Preschool" "A nature-friendly home for early childhood"
create_scene "safety-campus.svg" "#eff8ff" "#cbe8ff" "#5ca7e8" "Safe and Hygienic Campus" "Secure routines, clean spaces, trusted care"

create_scene "page-admissions.svg" "#edfff1" "#d2f6cb" "#6eca70" "Admissions Open" "Simple process for families"
create_scene "page-programs.svg" "#eef9ff" "#cee9ff" "#62b0ea" "Programs by Age" "Structured, playful growth paths"
create_scene "page-gallery.svg" "#fff5ea" "#ffe3bd" "#f2ac56" "Gallery Highlights" "Moments of joy and discovery"
create_scene "page-contact.svg" "#f7efff" "#e3d1ff" "#b091e8" "Contact Our Team" "Book a visit and speak with admissions"

create_scene "program-1.svg" "#effff2" "#d6f8d5" "#73cc6f" "Play Group" "Sensory play and happy routines"
create_scene "program-2.svg" "#eef8ff" "#d2e9ff" "#64afe8" "Nursery" "Language and social growth"
create_scene "program-3.svg" "#fff6ec" "#ffe4c9" "#f4b664" "Junior KG" "Foundations through activity"
create_scene "program-4.svg" "#f2eeff" "#ddd2ff" "#a48ae7" "Senior KG" "School readiness and confidence"
create_scene "program-5.svg" "#ebfff9" "#cdf6ea" "#57c7a3" "Daycare" "Nurturing care beyond school hours"

create_scene "activity-1.svg" "#f0fff4" "#d9f8d7" "#7acb72" "Jungle Carnival" "Costumes, songs, and celebrations"
create_scene "activity-2.svg" "#edf8ff" "#d2ebff" "#65b1e7" "Sports and Splash" "Team play and movement fun"
create_scene "activity-3.svg" "#fff7ee" "#ffe9c9" "#f2b45f" "Art and Craft" "Creativity with colors and shapes"
create_scene "activity-4.svg" "#f4f0ff" "#e2d6ff" "#aa91ea" "Story Circle" "Language and imagination time"
create_scene "activity-5.svg" "#fff0f6" "#ffd5ea" "#ef8aba" "Festival Week" "Culture and joyful participation"
create_scene "activity-6.svg" "#ecfff9" "#caf4e6" "#55c49e" "Garden Explorers" "Learning with nature"

create_scene "gallery-1.svg" "#eafff0" "#d2f7d5" "#70cb70" "Storytime Smiles" "Classroom joy"
create_scene "gallery-2.svg" "#edf8ff" "#cce8ff" "#63b0e8" "Nature Walk" "Outdoor discovery"
create_scene "gallery-3.svg" "#fff7ed" "#ffe2c2" "#f0b15a" "Color Splash" "Creative art corner"
create_scene "gallery-4.svg" "#f4efff" "#deceff" "#a58ae8" "Annual Stage" "Events and performances"
create_scene "gallery-5.svg" "#ecfff9" "#d1f5ea" "#58c3a2" "Learning Nook" "Guided classroom activity"
create_scene "gallery-6.svg" "#fff0f5" "#ffd6e7" "#ee92b6" "Butterfly Garden" "Nature play"
create_scene "gallery-7.svg" "#edf4ff" "#d4e3ff" "#6d9de5" "Clay Modelling" "Fine motor fun"
create_scene "gallery-8.svg" "#fff7ee" "#ffe8d1" "#f2b874" "Graduation Day" "Proud little achievers"
create_scene "gallery-9.svg" "#eefff3" "#d4f6d8" "#76cc72" "Circle Learning" "Interactive sessions"
create_scene "gallery-10.svg" "#eef9ff" "#d6ecff" "#6bb2e8" "Outdoor Play" "Energy and teamwork"
create_scene "gallery-11.svg" "#fff2f8" "#ffdceb" "#ef97bc" "Rainbow Painting" "Creative confidence"
create_scene "gallery-12.svg" "#f2f0ff" "#dfd5ff" "#a790eb" "Family Day" "Parents and children together"

create_avatar "teacher-1.svg" "#8fd5a8" "#5e4b3b" "#5cb874" "Aarohi Sharma"
create_avatar "teacher-2.svg" "#8ec6f1" "#3e3128" "#5ea6da" "Meera Joseph"
create_avatar "teacher-3.svg" "#f0b48f" "#4a372f" "#d88e5f" "Ridhima Patel"
create_avatar "teacher-4.svg" "#c9afea" "#3d2e2a" "#a88ad3" "Neha Menon"

