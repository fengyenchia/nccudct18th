import type { Metadata } from "next";
import "./globals.css";
import SiteChrome from '@/components/layout/SiteChrome';



export const metadata: Metadata = {
  title: "NCCU DCT 18th",
  description: "政大數位內容學程-第十八屆畢業製作",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-TW" className="h-full antialiased">
      {/* <body className="min-h-full flex flex-col">{children}</body> */}
      <body className="min-h-full flex flex-col">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
