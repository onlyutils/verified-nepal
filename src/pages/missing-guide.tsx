import { labels } from "@/i18n";
import type { Language, Page } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Phone } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { helplines } from "@/lib/helplines";
import { missingGuideCopy } from "@/i18n/missing-guide";
import { opmcmMissingPersonUrl, opmcmUnidentifiedUrl } from "@/lib/urls";

export function MissingGuide({ language, navigate }: { language: Language; navigate: (page: Page) => void }) {
  const t = labels[language];
  const c = missingGuideCopy[language];

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <PageHeader eyebrow={t.missingPersonsLabel} title={t.missingGuideTitle} description={c.intro} />
      <ol className="space-y-4">
        {c.steps.map((step, index) => (
          <li key={step.title}>
            <Card>
              <CardHeader className="flex-row items-start gap-4 space-y-0">
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-soft font-bold text-primary"
                >
                  {index + 1}
                </span>
                <CardTitle className="min-w-0 pt-1 text-lg [overflow-wrap:anywhere]">{step.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pl-[4.5rem] text-base leading-relaxed">
                {step.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {step.cta === "search" ? (
                  <Button type="button" onClick={() => navigate("search")} className="mt-2">
                    {c.search}
                  </Button>
                ) : null}
                {step.cta === "report" ? (
                  <Button asChild className="mt-2">
                    <a href={opmcmMissingPersonUrl} target="_blank" rel="noopener noreferrer">
                      {c.report}
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}
                {step.cta === "unidentified" ? (
                  <Button asChild className="mt-2 max-w-full whitespace-normal [overflow-wrap:anywhere]">
                    <a href={opmcmUnidentifiedUrl} target="_blank" rel="noopener noreferrer">
                      <span className="min-w-0">{c.unidentified}</span>
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
      <Card>
        <CardHeader>
          <CardTitle>{c.hotlines}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {helplines.map((helpline) => (
            <a
              key={helpline.key}
              href={`tel:${helpline.number}`}
              className="flex min-h-11 min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg border p-4 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex min-w-0 items-center gap-3">
                <Phone aria-hidden="true" className="size-5 shrink-0 text-destructive" />
                <span className="text-sm font-medium">{language === "ne" ? helpline.labelNe : helpline.labelEn}</span>
              </span>
              <span className="shrink-0 text-lg font-bold tabular-nums text-destructive">{helpline.number}</span>
            </a>
          ))}
        </CardContent>
      </Card>
      <p className="text-base leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">{c.closing}</p>
    </div>
  );
}
