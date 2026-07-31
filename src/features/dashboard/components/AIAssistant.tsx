"use client";

import { ArrowUpRight, Clock3, Sparkles, Wand2 } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { Button } from "../../../components/ui/Button";
import { aiSuggestions, recentSearches } from "../constants";
import { cn } from "../../../lib/utils";

interface AIAssistantProps {
  query: string;
  onQueryChange: (query: string) => void;
}

export function AIAssistant({ query, onQueryChange }: AIAssistantProps) {
  const visibleSuggestions = query
    ? aiSuggestions.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
    : aiSuggestions;

  return (
    <Card id="ai-assistant" tilt={false} className="border border-blue-100 bg-white/85 shadow-[0_20px_60px_rgba(37,99,235,0.08)]">
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <Heading level={3} className="text-slate-900">
              AI Learning Assistant
            </Heading>
            <Text variant="body">Ask in natural language, discover what to learn next, and keep moving.</Text>
          </div>
          <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
            <Wand2 className="h-5 w-5" />
          </div>
        </div>

        <div className="space-y-3">
          <label className="block">
            <span className="sr-only">What do you want to learn today?</span>
            <input
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="What do you want to learn today?"
              className="w-full rounded-2xl border border-blue-100 bg-blue-50/50 px-4 py-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            {visibleSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                className="rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-slate-900"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-4">
            <div className="flex items-center gap-2 text-blue-600">
              <Sparkles className="h-4 w-4" />
              <p className="text-sm font-semibold text-slate-900">Suggested next step</p>
            </div>
            <p className="mt-2 text-sm text-slate-600">Continue Fourier Series Mastery and finish the harmonic synthesis lesson.</p>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-sky-50 p-4">
            <div className="flex items-center gap-2 text-sky-600">
              <Clock3 className="h-4 w-4" />
              <p className="text-sm font-semibold text-slate-900">Recent searches</p>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {recentSearches.map((item) => (
                <span key={item} className="rounded-full bg-white px-2.5 py-1 text-xs text-slate-500 shadow-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-white px-4 py-3">
          <div>
            <p className="text-sm font-medium text-slate-900">Quick actions</p>
            <p className="text-sm text-slate-600">Jump into a new path, challenge, or review session.</p>
          </div>
          <Button variant="ghost" size="sm" className="text-blue-600">
            Open discovery
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}

