"use client";

import Link from "next/link";

export type NavigationItem = {
  id: string;
  label: string;
  href?: string;
};

type NavigationProps = {
  items: NavigationItem[];
  activeId?: string;
  ariaLabel: string;
  onSelect?: (id: string) => void;
};

export function Navigation({
  items,
  activeId,
  ariaLabel,
  onSelect,
}: NavigationProps) {
  const renderItem = (
    item: NavigationItem,
    index: number,
    desktop: boolean,
  ) => {
    const isActive = item.id === activeId;
    const className = `${desktop ? "text-page-title min-h-0 px-0" : "text-supporting-title min-h-(--size-control-min) px-xs"} flex shrink-0 items-center ${isActive ? (desktop ? "ps-l text-white" : "text-white") : "text-gray"}`;
    return (
      <li key={item.id} className="flex shrink-0 items-center gap-m">
        {!desktop && index > 0 && (
          <span aria-hidden="true" className="h-xl w-px shrink-0 bg-gray" />
        )}
        {item.href ? (
          <Link
            href={item.href}
            className={className}
            aria-current={isActive ? "page" : undefined}
          >
            {item.label}
          </Link>
        ) : (
          <button
            type="button"
            className={`${className} text-left`}
            aria-pressed={isActive}
            onClick={() => onSelect?.(item.id)}
          >
            {item.label}
          </button>
        )}
      </li>
    );
  };

  return (
    <nav
      aria-label={ariaLabel}
      className="w-full min-w-0 overflow-x-auto pb-1.5 lg:overflow-visible lg:pb-0"
    >
      {/* 手機版 */}
      <ul className="flex w-max min-w-full items-center gap-m whitespace-nowrap pt-xs pb-s lg:hidden">
        {items.map((item, index) => renderItem(item, index, false))}
      </ul>
      {/* 桌面版 */}
      <ul className="hidden flex-col items-start gap-s whitespace-nowrap lg:flex">
        {items.map((item, index) => renderItem(item, index, true))}
      </ul>
    </nav>
  );
}
