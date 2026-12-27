import type { Metadata } from "next";
import "./globals.css";
import SiteChrome from "@/components/layout/SiteChrome";
import BackgroundVideo from "@/components/layout/BackgroundVideo";

export const metadata: Metadata = {
  title: "NCCU DCT 18th",
  description: "政大數位內容學程-第十八屆畢業製作",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-TW" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <div aria-hidden="true" className="site-background">
          <BackgroundVideo />
        </div>
        <div className="relative z-0 flex min-h-full flex-1 flex-col">
          <SiteChrome>{children}</SiteChrome>
        </div>
      </body>
    </html>
  );
}
