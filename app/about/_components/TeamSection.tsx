"use client";

import Image from "next/image";
import { useState } from "react";
import { Navigation } from "@/components/layout/Navigation";

const teams = [
  {
    id: "general",
    label: "總召組",
    members: ["成員姓名 01", "成員姓名 02", "成員姓名 03"],
    image: "/pictures/主視覺.webp",
  },
  {
    id: "visual",
    label: "視設組",
    members: ["成員姓名 04", "成員姓名 05", "成員姓名 06"],
    image: "/pictures/主視覺.webp",
  },
  {
    id: "web",
    label: "網站組",
    members: ["成員姓名 07", "成員姓名 08", "成員姓名 09"],
    image: "/pictures/主視覺.webp",
  },
  {
    id: "public-relations",
    label: "公關／行銷組",
    members: ["成員姓名 10", "成員姓名 11", "成員姓名 12"],
    image: "/pictures/主視覺.webp",
  },
  {
    id: "operations",
    label: "展務組",
    members: ["成員姓名 13", "成員姓名 14", "成員姓名 15"],
    image: "/pictures/主視覺.webp",
  },
];

const teamNavigationItems = teams.map(({ id, label }) => ({ id, label }));

export function TeamSection() {
  const [activeTeamId, setActiveTeamId] = useState(teams[0].id);
  const activeTeam = teams.find((team) => team.id === activeTeamId) ?? teams[0];

  return (
    <section className="flex flex-col gap-2xl">
      <h2 className="text-page-title">策展團隊</h2>

      <div className="flex flex-col gap-15 lg:flex-row">
        <div className="lg:w-[216px] lg:shrink-0">
          <Navigation
            items={teamNavigationItems}
            activeId={activeTeamId}
            ariaLabel="團隊組別"
            onSelect={setActiveTeamId}
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-[37px]">
          <div className="flex flex-col gap-5">
            <h3 className="text-page-title">團隊成員</h3>

            <ul className="grid grid-cols-1 gap-l">
              {activeTeam.members.map((member) => (
                <li key={member} className="text-body">
                  {member}
                </li>
              ))}
            </ul>
          </div>

          <Image
            src={activeTeam.image}
            alt={`${activeTeam.label}團照`}
            width={1068}
            height={445}
            sizes="(min-width: 1024px) 1068px, 100vw"
            className="aspect-12/5 w-full bg-white object-cover"
          />
        </div>
      </div>
    </section>
  );
}
