export type Work = {
  slug: string;
  title: string;
  image: string;
  description: string;
};

export const mockWorks: Work[] = [
  { slug: "1", title: "Before Answer", image: "group1.png", description: "第一組的介紹文字。" },
  { slug: "2", title: "Person™", image: "group2.png", description: "第二組的介紹文字。" },
  { slug: "3", title: "Person™", image: "group3.png", description: "第三組的介紹文字。" },
  { slug: "4", title: "Person™", image: "group4.png", description: "第四組的介紹文字。" },
  { slug: "5", title: "Person™", image: "group5.png", description: "第五組的介紹文字。" },
];