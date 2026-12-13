'use client';

import { useEffect, useId, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu } from 'lucide-react';
import { ICON_SIZE, NAV_ITEMS, SUPPORT_HREF } from './site-config';

type HeaderProps = {
  /** 疊在主視覺上、不佔版面高度。未指定時：首頁自動疊上，其他頁不疊 */
  overlay?: boolean;
};

/**
 * Header 頁首
 * - 桌機（≥ 1024px）：品牌字標、完整主導覽、「支持我們」
 * - 平板 / 手機（< 1024px）：字標 + 可展開選單
 *
 * Token 對照
 * - 左右留白 layout/page-inset → page-container
 * - 桌機上下內距、主導覽內距與項目間距 spacing/xl → lg:py-xl、lg:px-xl、gap-xl
 * - 桌機字標與支持連結左右內距、窄版上下內距 spacing/m → lg:px-m、py-m
 * - 支持連結文字與箭頭間距 spacing/xs → gap-xs
 * - 導覽文字 color/white → text-white
 * - 導覽字級 font-size/supporting（Title 4）→ text-supporting-title
 * - 選單最小操作高度 44 → min-h-(--size-control-min)
 */
export default function Header({ overlay }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const isOverlay = overlay ?? pathname === '/';

  // 換頁時收起選單
  useEffect(() => setOpen(false), [pathname]);

  // Esc 收起選單
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isCurrent = (href: string) => (pathname.startsWith(href) ? 'page' : undefined);

  return (
    <header className={`${isOverlay ? 'absolute inset-x-0 top-0' : 'relative'} z-50 text-white`}>
      <div className="page-container flex items-center justify-between py-m lg:grid lg:grid-cols-[1fr_auto_1fr] lg:py-xl">
        {/* 字標 */}
        <Link href="/" aria-label="interface 首頁" className="inline-flex shrink-0 lg:justify-self-start lg:px-m">
          {/* TODO：替換成實際字標檔案；width / height 請填檔案原始尺寸 */}
          <Image src="/images/logo.svg" alt="interface" width={192} height={52} priority />
        </Link>

        {/* 桌機主導覽 */}
        <nav aria-label="主導覽" className="hidden lg:block lg:px-xl">
          <ul className="flex items-center gap-xl">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isCurrent(item.href)} className="text-supporting-title text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 桌機支持我們 */}
        <a
          href={SUPPORT_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="text-supporting-title hidden items-center gap-xs px-m text-white lg:inline-flex lg:justify-self-end"
        >
          支持我們
          <ArrowUpRight size={ICON_SIZE} aria-hidden="true" className="shrink-0" />
        </a>

        {/* 平板 / 手機選單開關：操作區至少 44 × 44 */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? '關閉選單' : '開啟選單'}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex min-h-(--size-control-min) min-w-(--size-control-min) items-center justify-center text-white lg:hidden"
        >
          <Menu size={ICON_SIZE} aria-hidden="true" />
        </button>
      </div>

      {/* 平板 / 手機展開選單（TODO：展開樣式待平板 / 手機 UI 圖確認） */}
      <nav id={menuId} aria-label="主導覽" hidden={!open} className="absolute inset-x-0 top-full bg-background lg:hidden">
        <ul className="page-container flex flex-col pb-m">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent(item.href)}
                className="text-supporting-title flex min-h-(--size-control-min) items-center text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={SUPPORT_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="text-supporting-title flex min-h-(--size-control-min) items-center gap-xs text-white"
            >
              支持我們
              <ArrowUpRight size={ICON_SIZE} aria-hidden="true" className="shrink-0" />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}