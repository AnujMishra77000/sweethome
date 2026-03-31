export type StickerSceneKey =
  | "hero"
  | "trust"
  | "about"
  | "whyChoose"
  | "programs"
  | "learning"
  | "daily"
  | "facilities"
  | "activities"
  | "gallery"
  | "teachers"
  | "testimonials"
  | "admission"
  | "enquiry"
  | "safety"
  | "faq"
  | "contact"
  | "map";

interface StickerPlacement {
  position: string;
  size: number;
  opacity: number;
  hideOnMobile?: boolean;
}

export interface StickerDecoration extends StickerPlacement {
  src: string;
}

const stickerFiles = [
  "10252209.png",
  "10684967.png",
  "10757422.png",
  "10775349.png",
  "10775373.png",
  "10776976.png",
  "10943938.png",
  "11020649.png",
  "11020658.png",
  "11191743.png",
  "11565158.png",
  "11618110.png",
  "12772858.png",
  "14287634.png",
  "4193367.png",
  "4383847.png",
  "4433178.png",
  "4433227.png",
  "4433265.png",
  "4481014.png",
  "4497826.png",
  "6029004.png",
  "6032446.png",
  "6143084.png",
  "6171969.png",
  "6423108.png",
  "6426761.png",
  "6518439.png",
  "6578851.png",
  "6645743.png",
  "7107868.png",
  "7152297.png",
  "7186745.png",
  "7286635.png",
  "7603200.png",
  "7603391.png",
  "7603418.png",
  "7603435.png",
  "7648675.png",
  "7745968.png",
  "7745974.png",
  "7745995.png",
  "7746009.png",
  "8165613.png",
  "8644368.png"
] as const;

const sceneOrder: StickerSceneKey[] = [
  "hero",
  "trust",
  "about",
  "whyChoose",
  "programs",
  "learning",
  "daily",
  "facilities",
  "activities",
  "gallery",
  "teachers",
  "testimonials",
  "admission",
  "enquiry",
  "safety",
  "faq",
  "contact",
  "map"
];

const placementPresets: StickerPlacement[][] = [
  [
    { position: "left-2 top-4 sm:left-8 sm:top-8", size: 58, opacity: 0.2 },
    { position: "right-2 top-10 sm:right-10 sm:top-12", size: 60, opacity: 0.2 },
    { position: "left-1 bottom-4 sm:left-10 sm:bottom-8", size: 62, opacity: 0.18 },
    { position: "right-1 bottom-3 sm:right-12 sm:bottom-8", size: 64, opacity: 0.18 },
    { position: "right-1/3 top-2 hidden lg:block", size: 56, opacity: 0.16, hideOnMobile: true }
  ],
  [
    { position: "left-3 top-10 sm:left-12 sm:top-14", size: 62, opacity: 0.2 },
    { position: "right-3 top-4 sm:right-14 sm:top-10", size: 56, opacity: 0.19 },
    { position: "left-2 bottom-3 sm:left-12 sm:bottom-10", size: 64, opacity: 0.17 },
    { position: "right-2 bottom-5 sm:right-16 sm:bottom-12", size: 60, opacity: 0.18 },
    { position: "left-1/3 top-3 hidden lg:block", size: 58, opacity: 0.16, hideOnMobile: true }
  ],
  [
    { position: "left-2 top-6 sm:left-7 sm:top-12", size: 60, opacity: 0.2 },
    { position: "right-3 top-8 sm:right-9 sm:top-16", size: 58, opacity: 0.2 },
    { position: "left-4 bottom-2 sm:left-14 sm:bottom-9", size: 66, opacity: 0.18 },
    { position: "right-2 bottom-2 sm:right-10 sm:bottom-10", size: 62, opacity: 0.18 },
    { position: "left-1/2 top-4 hidden lg:block", size: 54, opacity: 0.15, hideOnMobile: true }
  ]
];

const buildSceneStickers = (sceneIndex: number): StickerDecoration[] => {
  const fileStart = (sceneIndex * 5) % stickerFiles.length;
  const preset = placementPresets[sceneIndex % placementPresets.length];

  return preset.map((placement, index) => ({
    ...placement,
    src: `/images/stickers/${stickerFiles[(fileStart + index) % stickerFiles.length]}`
  }));
};

export const stickerScenes = sceneOrder.reduce(
  (acc, scene, index) => {
    acc[scene] = buildSceneStickers(index);
    return acc;
  },
  {} as Record<StickerSceneKey, StickerDecoration[]>
);
