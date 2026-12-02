"use client";

import { useLanguage } from "@/lib/i18n";

export function ProjectLocalizedView({
  idView,
  enView,
}: {
  idView: React.ReactNode;
  enView: React.ReactNode;
}) {
  const { lang } = useLanguage();
  return <>{lang === "en" ? enView : idView}</>;
}
