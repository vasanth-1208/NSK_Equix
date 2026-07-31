"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { categoryCards } from "../constants";
import { cn } from "../../../lib/utils";

export function CategorySection() {
  return (
    <section className="space-y-5">
      <div>
        <Heading level={3} className="text-slate-900">
          Browse by category
        </Heading>
        <Text variant="body">Explore the subject area that best matches your next learning goal.</Text>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {categoryCards.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.03 }}
          >
            <Card tilt={false} className="h-full border border-blue-100 bg-white/85">
              <div className="space-y-4">
                <div className={cn("h-24 rounded-3xl bg-gradient-to-br", category.accent)} />
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-base font-semibold text-slate-900">{category.title}</p>
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs text-slate-500">
                      {category.pathCount} paths
                    </span>
                  </div>
                  <Text variant="body">{category.description}</Text>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="h-2 flex-1 rounded-full bg-blue-100">
                    <div className={cn("h-2 rounded-full bg-gradient-to-r", category.accent)} style={{ width: `${category.progress}%` }} />
                  </div>
                  <span className="text-xs text-slate-500">{category.progress}%</span>
                </div>
                <Button variant="ghost" className="w-full justify-between text-blue-600">
                  {category.cta}
                  <Sparkles className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

