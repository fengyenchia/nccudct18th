"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

type BackLinkProps = {
  href: string;
};

function handleBackNavigation(event: { preventDefault: () => void }) {
  const { navigation } = window as Window & {
    navigation?: { canGoBack: boolean };
  };

  if (navigation?.canGoBack) {
    event.preventDefault();
    window.history.back();
  }
}

export function BackLink({ href }: BackLinkProps) {
  return (
    <Link
      href={href}
      aria-label="返回"
      onNavigate={handleBackNavigation}
      className="inline-flex gap-s min-h-(--size-control-min) min-w-(--size-control-min) items-center justify-center"
    >
      <ArrowLeft size={24} aria-hidden="true" />
      <p className="text-body">返回</p>
    </Link>
  );
}
