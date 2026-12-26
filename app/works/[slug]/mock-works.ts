export type Work = {
  slug: string;
  title: string;
  image: string;
  description: string;
  galleryImages: [string, string, string];
};

export const mockWorks: Work[] = [
  {
    slug: "1",
    title: "Before Answer",
    image: "/pictures/主視覺.webp",
    description:
      "當你向 AI 提出問題，從按下送出到答案出現的短短幾秒鐘，究竟發生了什麼？本作透過影像、感測與互動裝置，將生成式 AI 背後難以察覺的運算過程轉化為可感知的體驗。當冰冷的數學運算化為流暢、彷彿具有思想的語言，我們該如何理解 AI 的「思考」？",
    galleryImages: [
      "/pictures/主視覺.webp",
      "/pictures/主視覺.webp",
      "/pictures/主視覺.webp",
    ],
  },
  {
    slug: "2",
    title: "Person™",
    image: "/pictures/主視覺.webp",
    description: "第二組的介紹文字。",
    galleryImages: [
      "/pictures/主視覺.webp",
      "/pictures/主視覺.webp",
      "/pictures/主視覺.webp",
    ],
  },
  {
    slug: "3",
    title: "With(IN)",
    image: "/pictures/主視覺.webp",
    description: "第三組的介紹文字。",
    galleryImages: [
      "/pictures/主視覺.webp",
      "/pictures/主視覺.webp",
      "/pictures/主視覺.webp",
    ],
  },
  {
    slug: "4",
    title: "真善美之家",
    image: "/pictures/主視覺.webp",
    description: "第四組的介紹文字。",
    galleryImages: [
      "/pictures/主視覺.webp",
      "/pictures/主視覺.webp",
      "/pictures/主視覺.webp",
    ],
  },
  {
    slug: "5",
    title: "THE UNHEARD",
    image: "/pictures/主視覺.webp",
    description: "第五組的介紹文字。",
    galleryImages: [
      "/pictures/主視覺.webp",
      "/pictures/主視覺.webp",
      "/pictures/主視覺.webp",
    ],
  },
];
