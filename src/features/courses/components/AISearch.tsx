"use client";

import { Search, Sparkles, Clock3 } from "lucide-react";
import { Card } from "../../../components/ui/Card";
import { Text } from "../../../components/ui/Text";
import { aiSuggestions, recentSearches } from "../constants";
import { useMemo } from "react";

interface AISearchProps {
  query: string;
  onQueryChange: (query: string) => void;
}

export function AISearch({ query, onQueryChange }: AISearchProps) {
  const suggestions = useMemo(() => {
    if (!query) return aiSuggestions;
    return aiSuggestions.filter((item) => item.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  return (
    <Card tilt={false} className="border border-blue-100 bg-white/85 shadow-[0_20px_60px_rgba(37,99,235,0.08)]">
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900">AI Search</p>
            <Text variant="body">Search by course name, topic, or a natural-language goal.</Text>
          </div>
        </div>

        <label className="block">
          <span className="sr-only">What would you like to learn today?</span>
          <div className="flex items-center gap-3 rounded-3xl border border-blue-100 bg-blue-50/50 px-4 py-4">
            <Search className="h-4 w-4 text-blue-500" />
            <input
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="What would you like to learn today?"
              className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
            />
          </div>
        </label>

        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              className="rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-slate-900"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-blue-100 bg-white p-4">
            <p className="text-sm font-semibold text-slate-900">Suggested topics</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Fourier", "Python", "Linear Algebra", "Statistics"].map((topic) => (
                <span key={topic} className="rounded-full bg-blue-50 px-2.5 py-1 text-xs text-slate-600">
                  {topic}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-4">
            <div className="flex items-center gap-2 text-sky-600">
              <Clock3 className="h-4 w-4" />
              <p className="text-sm font-semibold text-slate-900">Recent searches</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {recentSearches.map((item) => (
                <span key={item} className="rounded-full bg-white px-2.5 py-1 text-xs text-slate-500 shadow-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

