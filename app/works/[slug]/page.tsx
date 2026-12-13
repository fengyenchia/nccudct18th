import { Suspense } from "react";
import { Navigation } from "./_components/Navigation";
import { WorkContent } from "./_components/WorkContent";

import { mockWorks } from "./mock-works";
import { BackLink } from "@/components/ui/BackLink";

type WorkDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ["1", "2", "3", "4", "5"].map((slug) => ({ slug }));
}

export default function WorkDetail({ params }: WorkDetailProps) {
  return (
    <main>
      <section className="page-container flex flex-col gap-3xl items-start">
        <BackLink href="/works"/>
        <section className="flex w-full flex-col gap-15 lg:flex-row">
          {/* 導航 */}
          <Suspense fallback={<Navigation />}>
            {params.then(({ slug }) => (
              <Navigation activeSlug={slug} />
            ))}
          </Suspense>
          {/* 作品內容 */}
          <Suspense fallback={null}>
            {params.then(({ slug }) => {
              const work = mockWorks.find((item) => item.slug === slug);
              return work ? <WorkContent work={work} /> : null;
            })}
          </Suspense>
        </section>
      </section>
    </main>
  );
}
