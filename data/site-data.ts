import {
  ActivityCard,
  ContactItem,
  FaqItem,
  FeatureCard,
  GalleryItem,
  HeroSlide,
  NavLinkItem,
  ProgramCard,
  TeamMember,
  Testimonial,
  ValueCard
} from "@/types/site";

export const schoolName = "Thrive Pre-School";

export const navLinks: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Admissions", href: "/admissions" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" }
];

export const heroSlides: HeroSlide[] = [
  {
    id: "slide-1",
    badge: "Green Learning Campus",
    title: "Learning in Nature, Growing with Joy",
    description:
      "A calm, child-safe preschool where outdoor wonder, curiosity, and early skills bloom together every day.",
    image: "/images/client/240_F_1807642280_Y7lCUAev2XHzz0rZ3xemUmbJwYbPNJH6.jpg",
    primaryCta: { label: "Book a Visit", href: "#enquiry" },
    secondaryCta: { label: "Explore Programs", href: "/programs" }
  },
  {
    id: "slide-2",
    badge: "Caring Classrooms",
    title: "Warm Teachers, Happy Little Learners",
    description:
      "Children build confidence through joyful routines, guided play, and meaningful one-to-one attention.",
    image: "/images/client/240_F_739542545_G0Vq0ERJHWDwoBgnKsa8U7FXTOiQivjP.jpg",
    primaryCta: { label: "Admission Details", href: "/admissions" },
    secondaryCta: { label: "Meet Our Team", href: "#teachers" }
  },
  {
    id: "slide-3",
    badge: "Playful Discovery",
    title: "Hands-On Learning in Safe Spaces",
    description:
      "Bright activity corners, sensory play, and teacher-guided discovery keep learning hands-on and engaging.",
    image: "/images/client/premium_photo-1726873245435-52342039361e.avif",
    primaryCta: { label: "See Facilities", href: "#facilities" },
    secondaryCta: { label: "View Gallery", href: "/gallery" }
  },
  {
    id: "slide-4",
    badge: "Admission Support",
    title: "Simple, Parent-Friendly Enrollment",
    description:
      "From first enquiry to classroom readiness, we keep admissions clear, supportive, and parent-friendly.",
    image: "/images/client/day-care-center-7355025_1280.jpg",
    primaryCta: { label: "Start Enquiry", href: "/admissions#enquiry" },
    secondaryCta: { label: "Talk to Admissions", href: "/contact" }
  },
  {
    id: "slide-5",
    badge: "Outdoor Exploration",
    title: "Nature Moments that Spark Curiosity",
    description:
      "Nature walks, garden corners, and open-air play help children grow curious, calm, and connected.",
    image: "/images/client/day-care-center-7355023_1280.jpg",
    primaryCta: { label: "Book a School Tour", href: "/admissions#enquiry" },
    secondaryCta: { label: "Discover Activities", href: "#activities" }
  }
];

export const aboutCards: ValueCard[] = [
  {
    title: "Our Mission",
    description:
      "To nurture confident and compassionate learners through joyful, play-based education rooted in safety and care.",
    icon: "Rocket"
  },
  {
    title: "Our Vision",
    description:
      "To become the most trusted preschool community where children begin their learning journey with curiosity and courage.",
    icon: "Eye"
  },
  {
    title: "Our Values",
    description:
      "Warmth, safety, creativity, respect, and parent partnership shape everything we do at Thrive Pre-School.",
    icon: "HeartHandshake"
  }
];

export const whyChooseItems: FeatureCard[] = [
  {
    title: "Safe Campus",
    description: "CCTV-monitored spaces, secure entry, and trained staff supervision throughout the day.",
    icon: "ShieldCheck"
  },
  {
    title: "Experienced Teachers",
    description: "Qualified and caring educators focused on each child's social and emotional growth.",
    icon: "Users"
  },
  {
    title: "Activity-Based Learning",
    description: "Hands-on projects, stories, music, and movement make learning meaningful and fun.",
    icon: "Shapes"
  },
  {
    title: "Nature-Connected Environment",
    description: "Green learning corners and outdoor exploration support curiosity and wellbeing.",
    icon: "Leaf"
  },
  {
    title: "Parent Communication",
    description: "Regular updates, progress reflections, and open channels keep families connected.",
    icon: "MessageCircleHeart"
  },
  {
    title: "Healthy Routines",
    description: "Daily hygiene practices, mindful snack habits, and balanced active-play schedules.",
    icon: "HandHeart"
  }
];

export const programs: ProgramCard[] = [
  {
    id: "play-group",
    title: "Play Group",
    ageGroup: "2 - 3 Years",
    description:
      "A gentle first-school experience with sensory play, rhythm, and social interaction.",
    highlights: ["Circle time", "Music & movement", "Storytelling basics"],
    image: "/images/client/premium_photo-1726873245435-52342039361e.avif"
  },
  {
    id: "nursery",
    title: "Nursery",
    ageGroup: "3 - 4 Years",
    description:
      "Language-rich and playful sessions that build communication, creativity, and confidence.",
    highlights: ["Pre-literacy", "Fine motor practice", "Theme-based learning"],
    image: "/images/client/240_F_739542545_G0Vq0ERJHWDwoBgnKsa8U7FXTOiQivjP.jpg"
  },
  {
    id: "junior-kg",
    title: "Junior KG",
    ageGroup: "4 - 5 Years",
    description:
      "Structured playful learning to strengthen foundational numeracy and social skills.",
    highlights: ["Phonics readiness", "Activity worksheets", "Confidence building"],
    image: "/images/client/day-care-center-7355022_1280.jpg"
  },
  {
    id: "senior-kg",
    title: "Senior KG",
    ageGroup: "5 - 6 Years",
    description:
      "School-readiness curriculum with problem solving, creativity, and communication focus.",
    highlights: ["Numeracy growth", "Reading readiness", "Leadership habits"],
    image: "/images/client/240_F_739542545_G0Vq0ERJHWDwoBgnKsa8U7FXTOiQivjP.jpg"
  },
  {
    id: "daycare",
    title: "Daycare",
    ageGroup: "2 - 8 Years",
    description:
      "A safe, nurturing extension with guided play, rest routines, and supervised care.",
    highlights: ["Comfort routines", "Healthy snack time", "Homework support"],
    image: "/images/client/240_F_1079074361_NzZFhWPppLjTkz85NEosvZweuySiF5Pu.jpg"
  }
];

export const learningApproach: FeatureCard[] = [
  {
    title: "Playful Discovery",
    description: "Children learn concepts naturally through guided games, stories, and exploration.",
    icon: "Sparkles"
  },
  {
    title: "Creative Expression",
    description: "Art, music, pretend play, and movement help children communicate confidently.",
    icon: "Palette"
  },
  {
    title: "Language & Communication",
    description: "Interactive conversations and phonics-friendly activities build vocabulary and listening.",
    icon: "MessagesSquare"
  },
  {
    title: "Motor Skill Growth",
    description: "Daily indoor-outdoor activity boosts coordination, balance, and body awareness.",
    icon: "Footprints"
  },
  {
    title: "Confidence Building",
    description: "Supportive routines and positive reinforcement nurture independence and self-esteem.",
    icon: "SunMedium"
  }
];

export const facilities: FeatureCard[] = [
  {
    title: "Smart Classrooms",
    description: "Interactive corners with age-appropriate tools and visual learning material.",
    icon: "MonitorSmartphone"
  },
  {
    title: "Adventure Play Zone",
    description: "Soft-surface play area for climbing, balancing, and imaginative movement.",
    icon: "Trees"
  },
  {
    title: "Activity Studio",
    description: "Dedicated room for dance, art, storytelling, and celebration rehearsals.",
    icon: "PartyPopper"
  },
  {
    title: "Safety Monitoring",
    description: "CCTV coverage and secured pickup protocol to ensure daily peace of mind.",
    icon: "Camera"
  },
  {
    title: "Transport Support",
    description: "GPS-enabled transport routes with verified caretakers on selected routes.",
    icon: "BusFront"
  },
  {
    title: "Reading Nook",
    description: "Calm mini-library with picture books, puzzles, and guided quiet-time sessions.",
    icon: "Library"
  }
];

export const activities: ActivityCard[] = [
  {
    title: "Little Jungle Carnival",
    description: "Annual costume and culture celebration with songs, skits, and parent participation.",
    image: "/images/client/day-care-center-7355023_1280.jpg",
    tag: "Annual Event"
  },
  {
    title: "Sports & Splash Day",
    description: "Fun races, obstacle play, and movement games that build teamwork and stamina.",
    image: "/images/client/day-care-center-7355022_1280.jpg",
    tag: "Outdoor"
  },
  {
    title: "Art & Craft Studio",
    description: "Hands-on sessions for painting, clay, collage, and festive craft projects.",
    image: "/images/client/premium_photo-1726873245435-52342039361e.avif",
    tag: "Creative"
  },
  {
    title: "Storytelling Circle",
    description: "Interactive storytelling with puppets, props, and expressive role play.",
    image: "/images/client/240_F_928530992_QyEF0GtqYJVnWkuy8J4kzudy1vmCE17v.jpg",
    tag: "Language"
  },
  {
    title: "Festival Weeks",
    description: "Seasonal celebrations that introduce cultural values and joyful traditions.",
    image: "/images/client/240_F_1079074361_NzZFhWPppLjTkz85NEosvZweuySiF5Pu.jpg",
    tag: "Celebration"
  },
  {
    title: "Garden Explorers",
    description: "Children plant, water, and observe nature while learning responsibility.",
    image: "/images/client/240_F_1807642280_Y7lCUAev2XHzz0rZ3xemUmbJwYbPNJH6.jpg",
    tag: "Nature"
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Storytime smiles",
    category: "Classroom",
    image: "/images/client/240_F_1807642280_Y7lCUAev2XHzz0rZ3xemUmbJwYbPNJH6.jpg"
  },
  {
    id: "g2",
    title: "Nature walk",
    category: "Outdoor",
    image: "/images/client/day-care-center-7355023_1280.jpg"
  },
  {
    id: "g3",
    title: "Color splash craft",
    category: "Art",
    image: "/images/client/premium_photo-1726873245435-52342039361e.avif"
  },
  {
    id: "g4",
    title: "Annual day stage",
    category: "Events",
    image: "/images/client/240_F_1079074361_NzZFhWPppLjTkz85NEosvZweuySiF5Pu.jpg"
  },
  {
    id: "g5",
    title: "Learning corner",
    category: "Classroom",
    image: "/images/client/240_F_928530992_QyEF0GtqYJVnWkuy8J4kzudy1vmCE17v.jpg"
  },
  {
    id: "g6",
    title: "Butterfly garden time",
    category: "Outdoor",
    image: "/images/client/240_F_399682459_3p2vpk27KWZUr9GsZV2TwonbkWwp0UVu.jpg"
  },
  {
    id: "g7",
    title: "Clay modeling",
    category: "Art",
    image: "/images/client/day-care-center-7355022_1280.jpg"
  },
  {
    id: "g8",
    title: "Graduation celebration",
    category: "Events",
    image: "/images/client/240_F_1807642280_Y7lCUAev2XHzz0rZ3xemUmbJwYbPNJH6.jpg"
  },
  {
    id: "g9",
    title: "Circle learning",
    category: "Classroom",
    image: "/images/client/240_F_739542545_G0Vq0ERJHWDwoBgnKsa8U7FXTOiQivjP.jpg"
  },
  {
    id: "g10",
    title: "Outdoor free play",
    category: "Outdoor",
    image: "/images/client/240_F_1079074316_wjg2U2HjOOuA5Jg6DnHwAtWN9Qf1X3uF.jpg"
  },
  {
    id: "g11",
    title: "Rainbow painting",
    category: "Art",
    image: "/images/client/day-care-center-7355025_1280.jpg"
  },
  {
    id: "g12",
    title: "Family participation day",
    category: "Events",
    image: "/images/client/240_F_739542545_G0Vq0ERJHWDwoBgnKsa8U7FXTOiQivjP.jpg"
  }
];

export const teachers: TeamMember[] = [
  {
    name: "Aarohi Sharma",
    role: "Early Years Lead",
    bio: "Specializes in play-based literacy and social-emotional learning for foundational years.",
    image: "/images/client/240_F_1567613672_MkqmNOszqp7UpFgeJHQLGuw62A6ymOBG.jpg"
  },
  {
    name: "Meera Joseph",
    role: "Nursery Mentor",
    bio: "Known for nurturing communication and confidence through storytelling and expressive play.",
    image: "/images/client/240_F_604881787_UEempy7DSbgC5NUWT1FWhG5OzkgAkfsm.jpg"
  },
  {
    name: "Ridhima Patel",
    role: "Creative Arts Educator",
    bio: "Leads art, movement, and festival projects that encourage imagination and teamwork.",
    image: "/images/client/240_F_1567613672_MkqmNOszqp7UpFgeJHQLGuw62A6ymOBG.jpg"
  },
  {
    name: "Neha Menon",
    role: "Daycare Coordinator",
    bio: "Ensures smooth care routines, parent communication, and a warm environment after school hours.",
    image: "/images/client/240_F_604881787_UEempy7DSbgC5NUWT1FWhG5OzkgAkfsm.jpg"
  }
];

export const testimonials: Testimonial[] = [
  {
    parent: "Ritika S.",
    relation: "Mother of Aarav (Nursery)",
    quote:
      "The teachers are warm, attentive, and genuinely invested. My son now looks forward to school every morning.",
    rating: 5
  },
  {
    parent: "Karan P.",
    relation: "Father of Myra (Play Group)",
    quote:
      "Safe campus, thoughtful curriculum, and regular updates for parents. We felt reassured from day one.",
    rating: 5
  },
  {
    parent: "Nisha & Dev",
    relation: "Parents of Kiaan (Junior KG)",
    quote:
      "A beautiful balance of fun and learning. Our child has become more confident and expressive.",
    rating: 5
  },
  {
    parent: "Sonal T.",
    relation: "Mother of Reya (Senior KG)",
    quote:
      "The transition to formal school feels easier now because of the strong foundations built here.",
    rating: 5
  }
];

export const faqs: FaqItem[] = [
  {
    question: "What is the admission age criteria?",
    answer:
      "Play Group starts from 2 years. Nursery is typically 3+ years, and KG levels follow age-appropriate progression."
  },
  {
    question: "Do you provide daycare after class hours?",
    answer:
      "Yes. Our daycare program includes supervised play, rest routine, and structured engagement with trained staff."
  },
  {
    question: "How do you ensure child safety?",
    answer:
      "We follow secure pickup authorization, CCTV monitoring, regular staff checks, and classroom-level supervision."
  },
  {
    question: "How do parents receive progress updates?",
    answer:
      "Parents receive regular updates via communication app, monthly interactions, and planned progress reviews."
  },
  {
    question: "What are the preschool timings?",
    answer:
      "Program timings vary by age group, typically between 8:30 AM and 1:00 PM. Daycare extends until evening."
  },
  {
    question: "Can we schedule a campus visit before admission?",
    answer:
      "Absolutely. You can book a guided visit through our enquiry form or call our admissions desk directly."
  }
];

export const contactItems: ContactItem[] = [
  {
    title: "Campus Address",
    value: "Runwal Garden-City, R-Gallaria Ground Floor",
    detail: "Thrive PreSchool",
    icon: "MapPin"
  },
  {
    title: "Call Admissions",
    value: "+91 98765 43210",
    detail: "Mon - Sat, 8:30 AM - 6:00 PM",
    icon: "PhoneCall",
    href: "tel:+919876543210"
  },
  {
    title: "Email",
    value: "hello@sweetsecondhomepreschool.com",
    detail: "We respond within one business day",
    icon: "Mail",
    href: "mailto:hello@sweetsecondhomepreschool.com"
  },
  {
    title: "WhatsApp",
    value: "+91 96198 24961",
    detail: "Quick answers for visit booking on WhatsApp",
    icon: "MessageCircle",
    href: "https://wa.me/919619824961"
  }
];

export const footerLinks = [
  {
    title: "Explore",
    items: [
      { label: "Home", href: "/" },
      { label: "Programs", href: "/programs" },
      { label: "Admissions", href: "/admissions" },
      { label: "Gallery", href: "/gallery" }
    ]
  },
  {
    title: "Parents",
    items: [
      { label: "Book a Visit", href: "/admissions#enquiry" },
      { label: "Safety & Hygiene", href: "/#safety" },
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: "/contact" }
    ]
  }
];

export const admissionSteps = [
  {
    title: "Submit Enquiry",
    description: "Share your child's details and preferred visit date through our quick form."
  },
  {
    title: "Campus Interaction",
    description: "Meet our educators, explore classrooms, and understand the program flow."
  },
  {
    title: "Assessment & Guidance",
    description: "Age-appropriate interaction with child and parent counselling session."
  },
  {
    title: "Complete Enrollment",
    description: "Finish documentation, choose plan, and confirm your child's seat."
  }
];

export const safetyPoints = [
  "Trained child supervision ratio in all classrooms and play zones",
  "Daily sanitation of toys, surfaces, and high-touch zones",
  "Secure pickup verification with authorized guardian list",
  "Health tracking and immediate parent communication protocol",
  "Safe food and hydration routines with allergy-awareness support"
];

export const trustHighlights = [
  {
    value: "1200+",
    label: "Happy Families",
    detail: "Parents who trusted us for early years education"
  },
  {
    value: "1:12",
    label: "Teacher-Child Ratio",
    detail: "Personal attention and guided learning every day"
  },
  {
    value: "35+",
    label: "Playful Activities",
    detail: "Monthly indoor, outdoor, and creative experiences"
  },
  {
    value: "98%",
    label: "Parent Satisfaction",
    detail: "Strong communication and child growth confidence"
  }
] as const;

export const dailyRhythmSteps = [
  {
    time: "8:30 AM",
    title: "Welcome Circle",
    description: "Warm greetings, mindfulness moments, and cheerful settling routine.",
    icon: "SunMedium"
  },
  {
    time: "9:15 AM",
    title: "Theme Learning",
    description: "Phonics, numeracy, and discovery activities through stories and play.",
    icon: "Sparkles"
  },
  {
    time: "10:30 AM",
    title: "Snack & Social Time",
    description: "Healthy snack break with supervised conversation and habits practice.",
    icon: "HandHeart"
  },
  {
    time: "11:15 AM",
    title: "Outdoor Exploration",
    description: "Movement games, nature corners, and motor-skill challenges in open play.",
    icon: "Trees"
  },
  {
    time: "12:00 PM",
    title: "Creative Studio",
    description: "Art, music, and storytelling circles that build confidence and expression.",
    icon: "Palette"
  },
  {
    time: "12:45 PM",
    title: "Reflection & Handover",
    description: "Calm recap, gratitude moments, and parent-ready handover updates.",
    icon: "MessageCircleHeart"
  }
] as const;
