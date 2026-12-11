import Link from "next/dist/client/link";
import { PartnerLogos } from "./_components/PartnerLogos";
import { ArrowUpRight } from "lucide-react";

export default function sponsor() {
  return (
    <main>
      <section className="page-container flex flex-col gap-5xl">
        <PartnerLogos
          title="協辦單位"
          logoNames={["單位名稱", "單位名稱", "單位名稱"]}
          logoImages={[
            "/images/sponsor/co-organizer/a.png",
            "/images/sponsor/co-organizer/a.png",
            "/images/sponsor/co-organizer/a.png",
          ]}
        />
        <PartnerLogos
          title="贊助商"
          logoNames={["贊助商名稱", "贊助商名稱", "贊助商名稱"]}
          logoImages={[
            "/images/sponsor/sponsors/a.png",
            "/images/sponsor/sponsors/a.png",
            "/images/sponsor/sponsors/a.png",
          ]}
        />
        <div className="flex flex-col items-start gap-xl">
          <h2 className="text-page-title">支持我們</h2>
          <p className="text-body">募資介紹文字</p>
          <Link href="https://example.com" className="bg-white text-background px-xl py-s">
            <div className="flex items-center gap-xs min-h-(--size-control-min)">
              <p className="text-supporting-title leading-none">支持我們</p>
              <ArrowUpRight />
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
