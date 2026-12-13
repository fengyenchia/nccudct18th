"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface PartnerLogosProps {
  title: string;
  logoNames: string[];
  logoImages: string[];
}

export function PartnerLogos({
  title,
  logoNames,
  logoImages,
}: PartnerLogosProps) {
  const [round, setRound] = useState(0);
  const total = logoNames.length;

  useEffect(() => {
    if (total <= 1) return;

    const timer = window.setInterval(() => {
      setRound((current) => current + 1);
    }, 5000); // 每 5 秒切换一次

    return () => window.clearInterval(timer);
  }, [total]);

  function renderLogos(count: number) {
    if (total === 0) return null;

    const groupCount = Math.ceil(total / count);
    const start = (round % groupCount) * count;

    return Array.from({ length: count }, (_, slot) => {
      const logoIndex = (start + slot) % total;
      const name = logoNames[logoIndex];

      return (
        <div key={slot} className="flex flex-col items-start gap-l">
          <Image
            src={logoImages[logoIndex]}
            alt={name}
            width={416}
            height={180}
            sizes="(min-width: 1024px) 416px, 334px"
            className="w-full aspect-416/180 object-fill bg-white"
          />
          <span className="text-body">{name}</span>
        </div>
      );
    });
  }

  return (
    <section className="flex flex-col items-start gap-xl">
      <h2 className="text-page-title">{title}</h2>
      {/* 手機 1；平板 2；桌面 3 */}
      <div className="grid w-full grid-cols-1 gap-4xl md:hidden">
        {renderLogos(1)}
      </div>

      <div className="hidden w-full gap-4xl md:grid md:grid-cols-2 lg:hidden">
        {renderLogos(2)}
      </div>

      <div className="hidden w-full gap-4xl lg:grid lg:grid-cols-3">
        {renderLogos(3)}
      </div>
    </section>
  );
}
