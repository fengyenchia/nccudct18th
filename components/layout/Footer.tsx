import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ICON_SIZE, SUPPORT_HREF } from './site-config';
import FooterDotMatrix from './FooterDotMatrix';

type FooterLink = { label: string; href: string; external?: boolean; arrow?: boolean };
type FooterColumn = { title: string; links: FooterLink[] };

// TODO：替換成實際社群網址與信箱
const SOCIAL = {
  instagram: 'https://www.instagram.com/',
  threads: 'https://www.threads.net/',
  facebook: 'https://www.facebook.com/',
  email: 'mailto:hello@example.com',
};

const EXHIBITION_INFO = ['展覽期間｜2027 年 5 月 21 日至 24 日', '開放時間｜每日 10:00 - 17:00，假日至 18:00'];

// TODO：href 請依實際路由調整
const COLUMNS: FooterColumn[] = [
  {
    title: '展覽資訊',
    links: [
      { label: '策展理念', href: '/exhibition#concept' },
      { label: '展覽資訊', href: '/exhibition#info' },
      { label: '交通資訊', href: '/exhibition#transport' },
      { label: '展場平面圖', href: '/exhibition#floor-plan' },
    ],
  },
  {
    title: '系列作品',
    links: [{ label: '作品總覽', href: '/works' }],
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
      { label: 'FB / IG / Threads', href: SOCIAL.instagram, external: true },
      { label: 'Gmail', href: SOCIAL.email, external: true },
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

/** 站外連結開新分頁；mailto 不需要 */
function externalProps(href: string) {
  return href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' };
}

/**
 * Footer 頁尾
 * - 桌機（≥ 1024px）：展覽資訊、全站連結、聯絡方式
 * - 窄版（< 1024px）：直排展覽資訊、聯絡方式、支持連結
 * - 手機版設計待定，目前與平板共用窄版
 *
 * Token 對照
 * - 左右留白 layout/page-inset → page-container
 * - 主要資訊群組間距 spacing/xl → gap-xl
 * - 群組標題與內容間距、窄版上下內距 spacing/l → gap-l、py-l
 * - 窄版展覽資訊行間距 spacing/m → gap-m
 * - 短連結間距 spacing/xs → gap-xs
 * - 桌機下內距 spacing/3xl → lg:pb-3xl
 * - 文字顏色 color/white → text-white
 * - 輔助文字字級 font-size/supporting（Text 2）→ text-supporting
 * - Footer 小標題（Title 4）→ text-supporting-title
 */
export default function Footer() {
  return (
    <footer className="text-white">
      {/* 桌機欄寬沒有 token，依 UI 圖量測：右側四欄各 200px */}
      <div className="page-container flex flex-col gap-xl py-l lg:grid lg:grid-cols-[1fr_repeat(4,minmax(0,200px))] lg:pb-3xl">
        {/* 展覽資訊 + 聯絡方式 */}
        <section aria-label="展覽資訊" className="flex flex-col gap-xl">
          {/* 展覽名稱*/}
          <p className="text-supporting-title">
            政大數位內容第十八屆畢展
            <br />
            <br />
            2027 第 46 屆新一代設計展
          </p>

          <ul className="flex flex-col gap-m">
            {EXHIBITION_INFO.map((line) => (
              <li key={line} className="text-supporting">
                {line}
              </li>
            ))}
          </ul>

          <ul className="flex items-center gap-l">
            {SOCIAL_ICONS.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} className="inline-flex" {...externalProps(s.href)}>
                  <Image src={s.src} alt="" width={32} height={32} />
                </a>
              </li>
            ))}
          </ul>

          {/* 支持連結：僅窄版 */}
          <a
            href={SUPPORT_HREF}
            className="text-supporting inline-flex w-fit items-center gap-xs lg:hidden"
            {...externalProps(SUPPORT_HREF)}
          >
            支持我們
            <ArrowUpRight size={ICON_SIZE} aria-hidden="true" className="shrink-0" />
          </a>
        </section>

        {/* 全站連結：僅桌機 */}
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="hidden flex-col gap-l lg:flex">
            <h2 className="text-supporting-title">{col.title}</h2>
            <ul className="flex flex-col gap-xs">
              {col.links.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      className="text-supporting inline-flex items-center gap-xs"
                      {...externalProps(link.href)}
                    >
                      {link.label}
                      {link.arrow && <ArrowUpRight size={ICON_SIZE} aria-hidden="true" className="shrink-0" />}
                    </a>
                  ) : (
                    <Link href={link.href} className="text-supporting">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* 最底部點陣字標：滿版寬度，不套左右留白 */}
      <FooterDotMatrix />
    </footer>
  );
}