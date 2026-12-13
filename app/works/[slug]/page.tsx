import { Suspense } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { WorkContent } from "./_components/WorkContent";

import { mockWorks } from "./mock-works";
import { BackLink } from "@/components/ui/BackLink";

const workNavigationItems = mockWorks.map((work) => ({
  id: work.slug,
  label: work.title,
  href: `/works/${work.slug}`,
}));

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
          <div className="lg:w-[277px] lg:shrink-0">
            <Suspense
              fallback={
                <Navigation
                  items={workNavigationItems}
                  ariaLabel="作品導覽"
                />
              }
            >
              {params.then(({ slug }) => (
                <Navigation
                  items={workNavigationItems}
                  activeId={slug}
                  ariaLabel="作品導覽"
                />
              ))}
            </Suspense>
          </div>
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
