import Image from "next/image";

export default function Home() {
  return (
    <main>
      <section className="relative min-h-svh">
        <Image
          src="/pictures/主視覺.webp"
          alt="畢展主視覺"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </section>

      <section className="page-container">
        <h1 className="text-page-title">政大數位內容學程-第十八屆畢業製作</h1>
      </section>
    </main>
  );
}
