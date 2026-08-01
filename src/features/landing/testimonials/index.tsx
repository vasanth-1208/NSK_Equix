"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "../../../components/layout/Container";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";
import { useSound } from "../../../providers/SoundProvider";
import { Star, ArrowLeft, ArrowRight, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  institution: string;
  quote: string;
  rating: number;
  initials: string;
  portrait: string;
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const { playSound } = useSound();
  
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const list: Testimonial[] = [
    {
      id: 1,
      name: "Dr. Sarah Jenkins",
      role: "Professor of Applied Mathematics",
      institution: "Stanford University",
      quote: "EquiX is the biggest breakthrough in math pedagogy I've seen in a decade. Being able to visualize and tweak vector fields in real-time builds visual intuition instantly. Students are actually understanding calculus concepts.",
      rating: 5,
      initials: "SJ",
      portrait: "/portraits/carl-friedrich-gauss.jpg",
    },
    {
      id: 2,
      name: "David Chen",
      role: "Lead Physics Instructor",
      institution: "MIT Charter School",
      quote: "The harmonics builder tab is brilliant. I wired it to our sound system and students could hear constructive wave interference as they drags the harmonic coefficients. Tactics-based learning is the future of STEM.",
      rating: 5,
      initials: "DC",
      portrait: "/portraits/leonhard-euler.jpg",
    },
    {
      id: 3,
      name: "Elisa Thorne",
      role: "Self-Taught Software Engineer",
      institution: "Independent Learner",
      quote: "The Boolean Logic sandbox made electrical engineering gate pathways finally click for me. I love that I can search lessons with CMD+K, play micro-sound clicks, and tweak inputs. It's incredibly polished UI/UX.",
      rating: 5,
      initials: "ET",
      portrait: "/portraits/alan-turing.jpg",
    },
  ];

  // Auto-play timer
  useEffect(() => {
    if (isHovered) {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
      return;
    }

    autoPlayRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % list.length);
    }, 5000);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isHovered, list.length]);

  const handleNext = () => {
    playSound("click");
    setIndex((prev) => (prev + 1) % list.length);
  };

  const handlePrev = () => {
    playSound("click");
    setIndex((prev) => (prev - 1 + list.length) % list.length);
  };

  const current = list[index];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      <Container className="flex flex-col items-center">
        {/* Header */}
        <div className="text-center max-w-3xl mb-16 flex flex-col items-center gap-4">
          <Badge variant="primary" className="px-3 py-1">
            Global Commendations
          </Badge>
          <Heading level={2} variant="primary" className="font-extrabold">
            Loved by STEM Educators
          </Heading>
          <Text variant="lead">
            Hear from mathematics professors, high school physics instructors, and software engineers utilizing active sandboxes.
          </Text>
        </div>

        {/* Carousel Area */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative w-full max-w-2xl flex flex-col items-center gap-8"
        >
          {/* Swipable Carousel Card */}
          <div className="w-full min-h-[280px] relative select-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(e, info) => {
                  if (info.offset.x > 60) handlePrev();
                  else if (info.offset.x < -60) handleNext();
                }}
                className="w-full cursor-grab active:cursor-grabbing"
              >
                <Card glowColor="indigo" tilt={false} className="p-8 bg-white border border-blue-100 relative">
                  <Quote className="absolute top-4 right-4 w-12 h-12 text-blue-100 pointer-events-none" />

                  <div className="flex flex-col gap-6 text-left">
                    {/* Star Rating */}
                    <div className="flex gap-1">
                      {Array.from({ length: current.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    {/* Quote text */}
                    <Text variant="lead" className="text-slate-700 font-display italic text-base leading-relaxed">
                      &ldquo;{current.quote}&rdquo;
                    </Text>

                    {/* User profile */}
                    <div className="flex items-center gap-4 pt-4 border-t border-blue-100">
                      <img
                        src={current.portrait}
                        alt={current.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-blue-100 shadow-sm"
                      />
                      <div>
                        <Heading level={4} className="text-sm font-bold text-slate-900">
                          {current.name}
                        </Heading>
                        <span className="text-[11px] text-slate-500 block">
                          {current.role} • <span className="text-blue-500">{current.institution}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between w-full pt-4 border-t border-blue-100">
            {/* Pagination Dots */}
            <div className="flex gap-2">
              {list.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    playSound("click");
                    setIndex(i);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all focus:outline-none ${
                    index === i ? "bg-blue-500 w-6" : "bg-blue-200 hover:bg-blue-300"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Next/Prev buttons */}
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="p-3 bg-blue-50 hover:bg-blue-100 rounded-xl border border-blue-100 hover:border-blue-200 transition-colors focus:outline-none"
                aria-label="Previous testimonial"
              >
                <ArrowLeft className="w-4 h-4 text-gray-400" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 bg-blue-50 hover:bg-blue-100 rounded-xl border border-blue-100 hover:border-blue-200 transition-colors focus:outline-none"
                aria-label="Next testimonial"
              >
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
