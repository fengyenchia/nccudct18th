import Link from "next/link";

const works = [
  { slug: "1", name: "Before Answer" },
  { slug: "2", name: "Person™" },
  { slug: "3", name: "With(IN)" },
  { slug: "4", name: "真善美之家" },
  { slug: "5", name: "THE UNHEARD" },
];

export function Navigation({ activeSlug }: { activeSlug?: string }) {
  return (
    <nav aria-label="作品導覽" className="flex flex-col items-start gap-s text-page-title lg:shrink-0 lg:whitespace-nowrap">
      {works.map(({ slug, name }) => {
        const isActive = slug === activeSlug;

        return (
          <Link
            key={slug}
            href={`/works/${slug}`}
            className={isActive ? "ps-l text-write" : "text-gray"}
            aria-current={isActive ? "page" : undefined}
          >
            {name}
          </Link>
        );
      })}
    </nav>
  );
}