import type { Work } from "../mock-works";
import Image from "next/image";

export function WorkContent({ work }: { work: Work }) {
  return (
    <article className="flex flex-col min-w-0 gap-5xl lg:flex-1">
      <Image
        src={`/works/work-detail/${work.image}`}
        alt={`${work.title}-作品封面`}
        width={1200}
        height={400}
        sizes="(min-width: 1024px) 1200px, 800px"
        className="object-cover bg-white lg:h-100"
        priority
      />
      <section className="flex flex-col gap-m">
        <h2 className="text-section-title">作品介紹</h2>
        <h2 className="text-body">{work.description}</h2>
      </section>
      <section className="flex flex-col gap-5">
        <h2 className="text-section-title">團隊成員</h2>
      </section>
      <section className="flex flex-col gap-5">
        <h2 className="text-section-title">活動花絮</h2>
        <div className="flex flex-col lg:flex-row gap-xl">
          <Image
            src="/works/work-detail/a.png"
            alt={`${work.title}-花絮照片1`}
            width={324}
            height={216}
            sizes="(min-width: 1024px) 324px, 240px"
            className="object-cover bg-white aspect-3/2"
            priority
          />{" "}
          <Image
             src="/works/work-detail/a.png"
            alt={`${work.title}-花絮照片2`}
            width={324}
            height={216}
            sizes="(min-width: 1024px) 324px, 240px"
            className="object-cover bg-white aspect-3/2"
            priority
          />{" "}
          <Image
             src="/works/work-detail/a.png"
            alt={`${work.title}-花絮照片3`}
            width={324}
            height={216}
            sizes="(min-width: 1024px) 324px, 240px"
            className="object-cover bg-white aspect-3/2"
            priority
          />
        </div>
      </section>
    </article>
  );
}
