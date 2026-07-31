"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { Button } from "../../../components/ui/Button";
import type { CourseCatalogDocument } from "../catalog-data";
import { slugifyCourseTitle } from "../course-slug";
import { buildAuthHref } from "../../../lib/auth-session";

export function CourseCatalogView({ catalog }: { catalog: CourseCatalogDocument }) {
  return (
    <div className="space-y-8">
      <Card tilt={false} className="overflow-hidden border border-blue-100 bg-white/90 p-0 shadow-[0_24px_80px_rgba(37,99,235,0.08)]">
        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <Heading level={1} variant="primary">
                {catalog.pageTitle}
              </Heading>
              <Text variant="lead" className="max-w-2xl">
                {catalog.intro}
              </Text>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href={buildAuthHref("/signup/student", "/courses")} className="w-full sm:w-auto">
                <Button variant="primary" glow className="w-full justify-center">
                  Start trial
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[12.5px] border border-blue-100 bg-blue-50">
              <Image
                src={catalog.heroImageUrl}
                alt={catalog.pageTitle}
                fill
                className="object-contain p-4"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>

            <label className="flex items-center gap-3 rounded-[12.5px] border border-blue-100 bg-white px-4 py-3 shadow-sm">
              <Search className="h-4 w-4 text-blue-500" />
              <span className="text-sm text-slate-500">{catalog.askPrompt}</span>
            </label>
          </div>
        </div>
      </Card>

      <div className="space-y-8">
        {catalog.sections.map((section) => (
          <section key={section.id} className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-2">
                <Badge variant="secondary" className="rounded-[12.5px]">
                  {section.tag}
                </Badge>
                <div>
                  <Heading level={3} className="text-slate-900">
                    {section.title}
                  </Heading>
                  <Text variant="body">{section.subtitle}</Text>
                </div>
              </div>
              {section.completion && (
                <span className="rounded-[12.5px] border border-blue-100 bg-white px-3 py-1 text-xs font-medium text-slate-500">
                  {section.completion}
                </span>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 auto-rows-fr">
              {section.courses.map((item) => (
                <Link key={`${section.id}-${item.title}`} href={`/courses/${slugifyCourseTitle(item.title)}`} className="block">
                  <Card
                    tilt={false}
                    className="h-full min-h-[280px] overflow-hidden border border-blue-100 bg-white/85 p-0 transition hover:-translate-y-0.5 hover:shadow-[0_20px_60px_rgba(37,99,235,0.12)]"
                  >
                    <div className="flex h-full flex-col">
                      <div className="relative aspect-[5/4] overflow-hidden rounded-t-[12.5px] bg-slate-50">
                        <Image
                          src={item.imageUrl}
                          alt={section.title}
                          fill
                          className="object-contain p-4"
                          sizes="(max-width: 1024px) 50vw, 20vw"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                        <div className="flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant={tag === "New" ? "accent" : "outline"}
                              className="rounded-[12.5px] px-2 py-0.5 text-[10px]"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="space-y-1">
                          <p className="text-[14px] font-semibold leading-snug text-slate-900">{item.title}</p>
                          <Text variant="muted" className="leading-snug text-[11px]">
                            {section.tag}
                          </Text>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      {catalog.archivedCourses.length > 0 || catalog.archivedTitle || catalog.archivedSubtitle ? (
        <Card tilt={false} className="border border-blue-100 bg-white/90">
          <div className="space-y-3">
            {catalog.archivedTitle ? (
              <Heading level={3} className="text-slate-900">
                {catalog.archivedTitle}
              </Heading>
            ) : null}
            {catalog.archivedSubtitle ? <Text variant="body">{catalog.archivedSubtitle}</Text> : null}
            {catalog.archivedCourses.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {catalog.archivedCourses.map((course) => (
                  <span key={course} className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs text-slate-600">
                    {course}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </Card>
      ) : null}
    </div>
  );
}
