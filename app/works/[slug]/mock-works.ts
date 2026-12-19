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
    description: "第一組的介紹文字。",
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
