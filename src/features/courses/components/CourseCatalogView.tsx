"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Search } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { Button } from "../../../components/ui/Button";
import type { CourseCatalogDocument } from "../catalog-data";
import { cn } from "../../../lib/utils";

export function CourseCatalogView({ catalog }: { catalog: CourseCatalogDocument }) {
  return (
    <div className="space-y-8">
      <Card tilt={false} className="overflow-hidden border border-blue-100 bg-white/90 p-0 shadow-[0_24px_80px_rgba(37,99,235,0.08)]">
        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                <Link href="/dashboard" className="text-blue-600 hover:text-blue-500">
                  Home
                </Link>
                <span>•</span>
                <span className="font-medium text-slate-900">Courses</span>
              </div>
              <div className="space-y-2">
                <Heading level={1} variant="primary">
                  {catalog.pageTitle}
                </Heading>
                <Text variant="lead" className="max-w-2xl">
                  {catalog.intro}
                </Text>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button variant="primary" glow className="w-full sm:w-auto" onClick={() => window.location.assign("/signup")}>
                Start trial
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Link
                href="/ai-tutor"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-blue-100 bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                Ask tutor
                <Sparkles className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-blue-100 bg-blue-50">
              <Image
                src={catalog.heroImageUrl}
                alt="Course catalog illustration"
                fill
                className="object-contain p-4"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>

            <label className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-sm">
              <Search className="h-4 w-4 text-blue-500" />
              <span className="text-sm text-slate-500">{catalog.askPrompt}</span>
            </label>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        <Heading level={2} variant="secondary">
          {catalog.pageSubtitle}
        </Heading>
        <Text variant="body">{catalog.pageSubtitle} organized with tags, grades, and visible progress signals.</Text>
      </div>

      <div className="space-y-8">
        {catalog.sections.map((section) => (
          <section key={section.id} className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-2">
                <Badge variant="secondary">{section.tag}</Badge>
                <div>
                  <Heading level={3} className="text-slate-900">
                    {section.title}
                  </Heading>
                  <Text variant="body">{section.subtitle}</Text>
                </div>
              </div>
              {section.completion && (
                <span className="rounded-full border border-blue-100 bg-white px-3 py-1 text-xs font-medium text-slate-500">
                  {section.completion}
                </span>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 auto-rows-fr">
              {section.courses.map((item) => (
                <Card
                  key={`${section.id}-${item.title}`}
                  tilt={false}
                  className="h-full min-h-[340px] overflow-hidden border border-blue-100 bg-white/85 p-0"
                >
                  <div className="flex h-full flex-col">
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
                      <Image
                        src={item.imageUrl}
                        alt={section.title}
                        fill
                        className="object-contain p-5"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <Badge key={tag} variant={tag === "New" ? "accent" : "outline"} className="px-2 py-0.5">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="space-y-1">
                        <p className="text-[15px] font-semibold leading-snug text-slate-900">{item.title}</p>
                        <Text variant="muted" className="leading-snug">
                          {section.tag}
                        </Text>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Card tilt={false} className="border border-blue-100 bg-white/90">
        <div className="space-y-3">
          <Heading level={3} className="text-slate-900">
            {catalog.archivedTitle}
          </Heading>
          <Text variant="body">{catalog.archivedSubtitle}</Text>
          <div className="flex flex-wrap gap-2">
            {catalog.archivedCourses.map((course) => (
              <span key={course} className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs text-slate-600">
                {course}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
