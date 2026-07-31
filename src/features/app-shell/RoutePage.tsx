"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Heading } from "../../components/ui/Heading";
import { Text } from "../../components/ui/Text";
import { cn } from "../../lib/utils";

interface RoutePageProps {
  title: string;
  subtitle: string;
  accent: string;
  description: string;
  bullets: string[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function RoutePage({
  title,
  subtitle,
  accent,
  description,
  bullets,
  ctaLabel = "Open courses",
  ctaHref = "/courses",
}: RoutePageProps) {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <Card tilt={false} className="overflow-hidden border border-blue-100 bg-white/85 p-0 shadow-[0_24px_80px_rgba(37,99,235,0.08)]">
        <div className={cn("h-36 bg-gradient-to-br", accent)} />
        <div className="space-y-5 p-6 sm:p-8">
          <Badge variant="primary" className="bg-white text-blue-700 border-blue-200">
            <Sparkles className="mr-1 h-3.5 w-3.5" />
            {subtitle}
          </Badge>
          <div className="max-w-3xl space-y-4">
            <Heading level={1} variant="primary">
              {title}
            </Heading>
            <Text variant="lead" className="max-w-2xl text-slate-600">
              {description}
            </Text>
          </div>
          <div className="flex flex-wrap gap-2">
            {bullets.map((bullet) => (
              <span key={bullet} className="rounded-full border border-blue-100 bg-white px-3 py-1 text-xs text-slate-600">
                {bullet}
              </span>
            ))}
          </div>
          <Button variant="primary" glow className="w-fit" onClick={() => router.push(ctaHref)}>
            {ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
