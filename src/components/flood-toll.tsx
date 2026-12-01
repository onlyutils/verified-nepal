import { ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { floodImpactStrings } from "@/i18n/flood-impact";
import { floodToll } from "@/lib/flood-toll";
import { formatNumber } from "@/lib/format";
import type { Language } from "@/lib/types";

export function FloodToll({ language }: { language: Language }) {
  const t = floodImpactStrings[language];
  return (
    <section className="mt-14">
      <SectionHeader title={t.tollHeading} />
      <p className="mt-2 text-sm text-muted-foreground">
        {t.tollAsOf}{" "}
        <a href={floodToll.reportUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary underline">
          {t.tollSourceLink} <ExternalLink aria-hidden="true" className="size-3" />
        </a>
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <StatCard value={formatNumber(floodToll.dead, language)} label={t.tollDead} tone="danger" />
        <StatCard value={formatNumber(floodToll.missing, language)} label={t.tollMissing} tone="danger" />
        <StatCard value={formatNumber(floodToll.rescued, language)} label={t.tollRescued} />
      </div>
      <h3 className="mt-6 text-sm font-semibold">{t.tollByDistrict}</h3>
      <dl className="mt-2 grid gap-x-8 text-sm sm:grid-cols-2 lg:grid-cols-3">
        {floodToll.deadByDistrict.map((district) => (
          <div key={district.en} className="flex justify-between gap-3 border-b py-2">
            <dt>{district[language]}</dt>
            <dd className="font-semibold tabular-nums">{formatNumber(district.count, language)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 max-w-3xl text-xs text-muted-foreground">{t.tollNote}</p>
    </section>
  );
}
