"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Sparkles, Star } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";

interface CourseHeaderProps {
  onJumpToPaths: () => void;
}

export function CourseHeader({ onJumpToPaths }: CourseHeaderProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="space-y-5 rounded-[28px] border border-blue-100 bg-white/85 p-6 shadow-[0_24px_80px_rgba(37,99,235,0.08)] sm:p-8"
    >
      <Badge variant="primary" className="bg-white text-blue-700 border-blue-200">
        <Sparkles className="mr-1 h-3.5 w-3.5" />
        Course catalog
      </Badge>
      <div className="max-w-3xl space-y-4">
        <Heading level={1} variant="primary">
          Learning Paths
        </Heading>
        <Text variant="lead" className="max-w-2xl text-slate-600">
          Build mastery through interactive, step-by-step learning experiences designed to keep momentum high and
          discovery effortless.
        </Text>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="primary" glow onClick={onJumpToPaths}>
          Start exploring
          <ArrowRight className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm text-slate-600">
          <BookOpen className="h-4 w-4 text-blue-500" />
          48 curated paths
        </div>
        <div className="flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm text-slate-600">
          <Star className="h-4 w-4 text-sky-500" />
          Personalized recommendations
        </div>
      </div>
    </motion.section>
  );
}

