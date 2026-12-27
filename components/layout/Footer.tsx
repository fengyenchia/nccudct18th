import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ICON_SIZE, SUPPORT_HREF } from './site-config';
import FooterDotMatrix from './FooterDotMatrix';

type FooterLink = { label: string; href: string; external?: boolean; arrow?: boolean };
type FooterColumn = { title: string; links: FooterLink[] };

// TODO：替換成實際社群網址
const SOCIAL = {
  instagram: 'https://www.instagram.com/',
  threads: 'https://www.threads.net/',
  facebook: 'https://www.facebook.com/',
};

// 展覽資訊：標籤｜內容
const EXHIBITION_INFO = [
  { label: '展覽期間', value: '2027 年 5 月 21 日至 24 日' },
  { label: '開放時間', value: '每日 10:00 - 17:00，假日至 18:00' },
];

// 依設計圖的欄位順序與內容。TODO：href 請依實際路由調整
const COLUMNS: FooterColumn[] = [
  {
    title: '系列作品',
    links: [{ label: '3D 展場', href: '/works#venue' },],
  },
  {
    title: '展覽資訊',
    links: [
      { label: '展覽資訊', href: '/info#info' },
      { label: '交通資訊', href: '/info#transport' },
    ],
  },
  {
    title: '關於我們',
    links: [
      { label: '學程介紹', href: '/about#program' },
      { label: '策展團隊', href: '/about#team' },
      { label: '指導老師', href: '/about#advisors' },
    ],
  },
  {
    title: '贊助夥伴',
    links: [
      { label: '贊助夥伴', href: '/sponsor' },
      { label: '支持我們', href: SUPPORT_HREF, external: true, arrow: true },
    ],
  },
];

// TODO：替換成設計稿的 icon 檔案；width / height 請填檔案原始尺寸
const SOCIAL_ICONS = [
  { label: 'Instagram', href: SOCIAL.instagram, src: '/icons/instagram.svg' },
  { label: 'Threads', href: SOCIAL.threads, src: '/icons/threads.svg' },
  { label: 'Facebook', href: SOCIAL.facebook, src: '/icons/facebook.svg' },
];

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' } as const;

/**
 * Footer 頁尾
 * - 桌機（≥ 1024px）：左側展覽資訊與社群圖示，右側四欄全站連結，最底部點陣字標
 * - 窄版（< 1024px）：展覽資訊與社群圖示在上，四欄連結兩欄並排在下（手機版設計待定）
 *
 * Figma Footer frame（Auto layout）
 * - flex-direction: column; align-items: flex-start → flex flex-col items-start
 * - padding 36px 40px 0px → 上 lg:pt-3xl（global.css 的 3xl = 36px）、左右 page-container、下 0
 * - gap: 24px → gap-xl
 * - 背景：public/footer/gradient.png 鋪滿 Footer，頂端 96px 漸層淡入，取代原本的 color/background 黑底
 * - isolation: isolate → isolate
 *
 * 左欄（依設計圖量測）
 * - 展覽名稱 → Title 1（text-page-title）
 * - 新一代設計展 → Title 3（text-subheading），與下方展覽資訊相距 spacing/s
 * - 展覽資訊 → Text 2（text-supporting），行間距 spacing/m，標籤與內容以 1px 分隔線隔開
 * - 名稱、資訊、社群圖示三組之間 spacing/xl；社群圖示間距 spacing/l
 *
 * 右側四欄
 * - 欄標題 Title 4（text-supporting-title），標題與連結間距 spacing/l，連結間距 spacing/xs
 * - 欄位順序：展覽資訊、系列作品、關於我們、贊助夥伴
 * - 欄距 spacing/xl；欄寬最寬 140px（比設計圖 180px 收近），視窗較窄時縮到內容寬度
 * - 連結 hover 時變 color/brand-secondary（#AAED40），與 Header 一致
 * - 左欄最少保留內容寬度，桌機時展覽期間、開放時間不換行；手機可換行，避免超出畫面
 */
export default function Footer() {
  return (
    <footer className="relative isolate flex flex-col items-start gap-xl pt-l text-white lg:pt-3xl">
      {/*
        背景圖層：public/footer/gradient.png 鋪滿 Footer。
        頂端用遮罩淡入（透明到不透明，長度 96px，等於 spacing/6xl），
        避免和上方頁面的黑色之間出現硬邊。
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/footer/gradient.png')] bg-cover bg-top bg-no-repeat [mask-image:linear-gradient(to_bottom,transparent,black_96px)]"
      />

      {/*
        資訊區疊在點陣字標上方（relative z-10）。
        外框本身不攔截滑鼠（pointer-events-none），只有文字區塊可點，
        點陣字標在空白處仍能感應滑鼠與點擊。
      */}
      <div className="page-container pointer-events-none relative z-10 grid grid-cols-2 gap-xl lg:grid-cols-[minmax(max-content,1fr)_repeat(4,minmax(max-content,140px))]">
        {/* 左欄：展覽名稱、展覽資訊、社群圖示 */}
        <section aria-label="展覽資訊" className="pointer-events-auto col-span-2 flex flex-col gap-xl lg:col-span-1">
          <p className="text-page-title">政大數位內容第十八屆畢展</p>

          <div className="flex flex-col gap-s">
            <p className="text-subheading">2027 第 46 屆新一代設計展</p>
            <dl className="flex flex-col gap-m">
              {EXHIBITION_INFO.map(({ label, value }) => (
                <div key={label} className="text-supporting flex items-start lg:whitespace-nowrap">
                  <dt className="shrink-0">{label}</dt>
                  {/* 分隔線對齊第一行文字（行高 1.5em、線高 1em） */}
                  <span aria-hidden="true" className="mx-s mt-[0.25em] h-[1em] w-(--stroke-control) shrink-0 bg-white" />
                  <dd className="min-w-0">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ul className="flex items-center gap-l">
            {SOCIAL_ICONS.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} className="inline-flex" {...EXTERNAL}>
                  <Image src={s.src} alt="" width={32} height={32} />
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* 四欄連結：手機與平板兩欄並排，桌機四欄靠右 */}
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="pointer-events-auto flex flex-col gap-l self-start">
            <h2 className="text-supporting-title">{col.title}</h2>
            <ul className="flex flex-col gap-xs">
              {col.links.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a href={link.href} className="text-supporting inline-flex items-center gap-xs hover:text-brand-secondary" {...EXTERNAL}>
                      {link.label}
                      {link.arrow && <ArrowUpRight size={ICON_SIZE} aria-hidden="true" className="shrink-0" />}
                    </a>
                  ) : (
                    <Link href={link.href} className="text-supporting hover:text-brand-secondary">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/*
        最底部點陣字標：滿版寬度、不套左右留白，下內距 0。
        桌機依設計圖往上疊進資訊區：在 1436px 畫框量得重疊約 93px（約畫框寬的 6.5%），
        用百分比讓重疊量跟著點陣一起縮放，最多 93px。
      */}
      <div className="relative z-0 w-full lg:-mt-[min(6.5%,93px)]">
        <FooterDotMatrix />
      </div>
    </footer>
  );
}