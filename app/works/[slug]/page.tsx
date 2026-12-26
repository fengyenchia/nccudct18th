import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/layout/Navigation";
import { BackLink } from "@/components/ui/BackLink";
import { WorkContent } from "./_components/WorkContent";
import { mockWorks } from "./mock-works";

const workNavigationItems = mockWorks.map((work) => ({
  id: work.slug,
  label: work.title,
  href: `/works/${work.slug}`,
}));

type WorkDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return mockWorks.map(({ slug }) => ({ slug }));
}

async function WorkDetails({ params }: WorkDetailProps) {
  const { slug } = await params;
  const work = mockWorks.find((item) => item.slug === slug);

  if (!work) notFound();

  return (
    <>
      <Navigation
        items={workNavigationItems}
        activeId={slug}
        ariaLabel="作品導覽"
      />
      <WorkContent work={work} />
    </>
  );
}

export default function WorkDetail({ params }: WorkDetailProps) {
  return (
    <main>
      <section className="page-container grid min-w-0 grid-cols-1 gap-0 lg:grid-cols-[344px_minmax(0,1fr)] lg:gap-x-15 lg:gap-y-3xl">
        <div className="pt-1.5 lg:col-span-2 lg:pt-0">
          <BackLink href="/works" />
        </div>
        <Suspense fallback={null}>
          <WorkDetails params={params} />
        </Suspense>
      </section>
    </main>
  );
}
