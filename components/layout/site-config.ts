// Header 與 Footer 共用的連結與常數（屬於 layout，與「Navigation 導覽」側欄元件無關）。
// 注意：這個檔案不能加 'use client'，伺服器元件（Footer）才能讀到真正的值。

export type NavItem = { label: string; href: string };

// TODO：href 請依實際路由調整
export const NAV_ITEMS: NavItem[] = [
  { label: '展覽資訊', href: '/exhibition' },
  { label: '系列作品', href: '/works' },
  { label: '關於我們', href: '/about' },
  { label: '贊助夥伴', href: '/sponsor' },
];

// TODO：替換成實際的「支持我們」連結（站外連結，開新分頁）
export const SUPPORT_HREF = 'https://example.com/support';

/** 規格：Lucide 圖示尺寸 24 px */
export const ICON_SIZE = 24;