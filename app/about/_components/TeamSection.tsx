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
      <div className="flex flex-col gap-xl">
        <h2 className="text-section-title lg:text-page-title">學程介紹</h2>
        <p className="text-supporting lg:text-body ">
          國立政治大學數位內容與科技學士學位學程（Digital Content and
          Technologies Bachelor's Program）於 2011
          年設立，現為國內第一所融合傳播學院與資訊學院（資訊科學系）的跨領域學位學程。學程結合政治大學在人文社會、傳播與資訊科技領域的教學與研究資源，以雙主修形式提供全校學生修習數位內容與科技的第二專長，培養兼具原本科系專業與數位跨域能力的人才。
        </p>
      </div>

      <div className="flex flex-col gap-xl lg:gap-2xl">
        <h2 className="text-section-title lg:text-page-title">策展團隊</h2>
        <div className="flex flex-col gap-xl lg:gap-15 lg:flex-row">
          <div className="lg:w-[216px] lg:shrink-0">
            <Navigation
              items={teamNavigationItems}
              activeId={activeTeamId}
              ariaLabel="團隊組別"
              onSelect={setActiveTeamId}
              mobileActiveTextClassName="text-subheading"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-xl lg:gap-[37px]">
            <Image
              src={activeTeam.image}
              alt={`${activeTeam.label}團照`}
              width={1068}
              height={445}
              sizes="(min-width: 1024px) 1068px, 100vw"
              className="aspect-12/5 w-full bg-white object-cover"
            />
            <ul className="flex flex-wrap gap-x-l lg:gap-x-xl gap-y-5 lg:gap-y-l">
              {activeTeam.members.map((member) => (
                <li key={member} className="text-body">
                  {member}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-xl">
        <h2 className="text-section-title lg:text-page-title">指導老師</h2>
        {/* 老師一 */}
        <div className="flex flex-col lg:flex-row gap-xl lg:gap-4xl">
          <section className="flex flex-col items-center lg:items-start gap-xl lg:gap-0">
            <Image
              src="/pictures/主視覺.webp"
              alt="指導老師一"
              width={309}
              height={384}
              sizes="(min-width: 1024px) 1068px, 100vw"
              className="aspect-309/384 bg-white object-cover"
            />
            <h3 className="lg:hidden flex text-section-title">老師姓名一</h3>
          </section>
          <div className="flex min-w-0 flex-1 flex-col gap-xl">
            <h3 className="hidden lg:flex text-page-title">老師姓名一</h3>
            <div className="flex flex-col gap-m">
              <p className="text-subheading">職稱／任教單位</p>
              <p className="text-body lg:text-supporting">
                簡介內容文字簡介內容文字簡介內容文字簡介內容文字。
              </p>
            </div>
            <div className="flex flex-col gap-m">
              <p className="text-subheading">研究專長</p>
              <p className="text-body lg:text-supporting">
                簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字。
              </p>
            </div>
            <div className="flex flex-col gap-m">
              <p className="text-subheading">教師簡介</p>
              <p className="text-body lg:text-supporting">
                簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字。
              </p>
            </div>
          </div>
        </div>
        {/* 老師二 */}
        <div className="flex flex-col lg:flex-row gap-xl lg:gap-4xl">
          <section className="flex flex-col items-center lg:items-start gap-xl lg:gap-0 lg:order-2">
            <Image
              src="/pictures/主視覺.webp"
              alt="指導老師二"
              width={309}
              height={384}
              sizes="(min-width: 1024px) 1068px, 100vw"
              className="aspect-309/384 bg-white object-cover"
            />
            <h3 className="lg:hidden flex text-section-title">老師姓名二</h3>
          </section>
          <div className="flex min-w-0 flex-1 flex-col gap-xl lg:order-1">
            <h3 className="hidden lg:flex text-page-title">老師姓名二</h3>
            <div className="flex flex-col gap-m">
              <p className="text-subheading">職稱／任教單位</p>
              <p className="text-body lg:text-supporting">
                簡介內容文字簡介內容文字簡介內容文字簡介內容文字。
              </p>
            </div>
            <div className="flex flex-col gap-m">
              <p className="text-subheading">研究專長</p>
              <p className="text-body lg:text-supporting">
                簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字。
              </p>
            </div>
            <div className="flex flex-col gap-m">
              <p className="text-subheading">教師簡介</p>
              <p className="text-body lg:text-supporting">
                簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字簡介內容文字。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
