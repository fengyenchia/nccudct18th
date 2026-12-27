import type { Work } from "../mock-works";
import Image from "next/image";

export function WorkContent({ work }: { work: Work }) {
  return (
    <article className="mt-xs flex min-w-0 flex-col gap-3xl lg:mt-0 lg:flex-1 lg:gap-5xl">
      <Image
        src={`${work.image}`}
        alt={`${work.title}-作品封面`}
        width={1200}
        height={400}
        sizes="(min-width: 1024px) 1200px, 800px"
        className="aspect-3/1 object-cover bg-white lg:h-100"
        priority
      />
      <section className="flex flex-col gap-l lg:gap-m">
        <h2 className="text-subheading lg:text-section-title">作品介紹</h2>
        <h2 className="text-supporting lg:text-body">{work.description}</h2>
      </section>
      <section className="flex flex-col gap-l lg:gap-m">
        <h2 className="text-subheading lg:text-section-title">團隊成員</h2>
      </section>
      <section className="flex flex-col gap-l lg:gap-5">
        <h2 className="text-subheading lg:text-section-title">活動花絮</h2>
        <div className="grid grid-cols-1 gap-xl lg:grid-cols-3">
          {work.galleryImages.map((image, index) => (
            <Image
              key={`${work.slug}-gallery-${index + 1}`}
              src={image}
              alt={`${work.title}-花絮照片${index + 1}`}
              width={324}
              height={216}
              sizes="(min-width: 1024px) 324px, 100vw"
              className="aspect-3/2 w-full bg-white object-cover"
            />
          ))}
        </div>
      </section>
    </article>
  );
}
