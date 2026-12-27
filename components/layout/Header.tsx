'use client';

import { useEffect, useId, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ICON_SIZE, NAV_ITEMS, SUPPORT_HREF } from './site-config';
import { ArrowUpRight } from 'lucide-react';

type HeaderProps = {
  overlay?: boolean;
};


export default function Header({ overlay }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const isOverlay = overlay ?? pathname === '/';

  useEffect(() => setOpen(false), [pathname]);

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
    <header
  className={`${isOverlay ? 'absolute inset-x-0 top-0' : 'relative'} z-50 text-white ${
    open ? 'bg-background lg:bg-transparent' : ''
  }`}
>
      <div className="page-container flex items-center justify-between py-m lg:grid lg:grid-cols-[1fr_auto_1fr] lg:py-xl">
        <Link href="/" aria-label="interface 首頁" className="group inline-flex shrink-0 lg:justify-self-start lg:px-m">
          {/* 白色底圖持續顯示；hover 與鍵盤聚焦時疊上亮綠圖層 */}
          <span className="relative inline-flex">
            <Image src="/header/header-logo.png" alt="interface" width={192} height={52} priority />
            <Image
              src="/header/header-logo-hover.png"
              alt=""
              aria-hidden="true"
              width={192}
              height={52}
              priority
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
          </span>
        </Link>

        <nav aria-label="主導覽" className="hidden lg:block lg:px-xl">
          <ul className="flex items-center gap-xl">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isCurrent(item.href)} className="text-supporting-title text-white hover:text-brand-secondary">                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={SUPPORT_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="text-supporting-title hidden items-center gap-xs px-m text-white hover:text-brand-secondary lg:inline-flex lg:justify-self-end"        >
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
          {/* 兩條線；展開時旋轉成 X */}
<span aria-hidden="true" className="relative block size-6">
  <span
    className={`absolute top-1/2 left-0 -mt-px h-0.5 w-6 bg-current transition-transform duration-200 motion-reduce:transition-none ${
      open ? 'translate-y-0 rotate-45' : '-translate-y-1'
    }`}
  />
  <span
    className={`absolute top-1/2 left-0 -mt-px h-0.5 w-6 bg-current transition-transform duration-200 motion-reduce:transition-none ${
      open ? 'translate-y-0 -rotate-45' : 'translate-y-1'
    }`}
  />
</span>
        </button>
      </div>

      {/* 平板 / 手機展開選單（TODO：展開樣式待平板 / 手機 UI 圖確認） */}
      <nav
  id={menuId}
  aria-label="主導覽"
  hidden={!open}
  className="absolute inset-x-0 top-full bg-background after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-4xl after:bg-linear-to-b after:from-background after:to-transparent lg:hidden"
>
        <ul className="page-container flex flex-col pb-m">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent(item.href)}
                className="text-supporting-title flex min-h-(--size-control-min) items-center text-white hover:text-brand-secondary"              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={SUPPORT_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="text-supporting-title flex min-h-(--size-control-min) items-center gap-xs text-white hover:text-brand-secondary"            >
              支持我們
              <ArrowUpRight size={ICON_SIZE} aria-hidden="true" className="shrink-0" />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}