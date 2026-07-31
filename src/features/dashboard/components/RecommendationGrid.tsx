"use client";

import { ArrowRight, Clock3 } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { recommendations } from "../constants";
import { Button } from "../../../components/ui/Button";
import { cn } from "../../../lib/utils";
import { motion } from "framer-motion";

interface RecommendationGridProps {
  filter?: string;
}

export function RecommendationGrid({ filter = "" }: RecommendationGridProps) {
  const filtered = recommendations.filter((item) =>
    `${item.topic} ${item.summary}`.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Heading level={3} className="text-slate-900">
            Recommended learning paths
          </Heading>
          <Text variant="body">Adaptive suggestions based on what you’ve been exploring and where you can grow next.</Text>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {filtered.map((item, index) => (
          <motion.div
            key={item.topic}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.04 }}
          >
            <Card tilt={false} className="h-full border border-blue-100 bg-white/85">
              <div className={cn("h-28 rounded-2xl bg-gradient-to-br", item.accent)} />
              <div className="mt-4 space-y-4">
                <div className="space-y-1">
                  <p className="text-base font-semibold text-slate-900">{item.topic}</p>
                  <p className="text-sm text-slate-500">{item.difficulty}</p>
                </div>

                <p className="text-sm leading-relaxed text-slate-600">{item.summary}</p>

                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1">
                    <Clock3 className="h-3.5 w-3.5" />
                    {item.duration}
                  </span>
                  <span>{item.progress}% started</span>
                </div>

                <div className="space-y-2">
                  <div className="h-2 rounded-full bg-blue-100">
                    <div
                      className={cn("h-2 rounded-full bg-gradient-to-r", item.accent)}
                      style={{ width: `${Math.max(item.progress, 12)}%` }}
                    />
                  </div>
                  <Button variant="outline" className="w-full justify-center">
                    {item.buttonLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
