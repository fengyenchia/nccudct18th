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
  return (
    <nav
      aria-label={ariaLabel}
      className="flex w-full flex-col items-start gap-s text-page-title lg:whitespace-nowrap"
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        const className = isActive ? "ps-l text-white" : "text-gray";

        if (item.href) {
          return (
            <Link
              key={item.id}
              href={item.href}
              className={className}
              aria-current={isActive ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            className={`${className} text-left`}
            aria-pressed={isActive}
            onClick={() => onSelect?.(item.id)}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
