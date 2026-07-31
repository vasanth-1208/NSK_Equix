"use client";

import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { Container } from "../../../components/layout/Container";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { Badge } from "../../../components/ui/Badge";
import { useSound } from "../../../providers/SoundProvider";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export function FAQ() {
  const { playSound } = useSound();

  const list: FAQItem[] = [
    {
      id: "faq-1",
      question: "How does the tactile active learning model differ from standard video platforms?",
      answer: "Standard video platforms encourage passive ingestion, leading to fast memory decay. EquiX forces active cognitive assembly by requiring you to manipulate nodes, drag sliders, and wire logic flows. If you touch and change the parameters yourself, you build immediate visual intuition that locks into your memory.",
    },
    {
      id: "faq-2",
      question: "Is there any offline support for these mathematical equations?",
      answer: "Yes, our landing page and sandbox tools package local, offline KaTeX stylesheets. This ensures equations render instantly without relying on heavy external math CDNs, preserving layout safety and maintaining FCP speeds.",
    },
    {
      id: "faq-3",
      question: "How performant is the 3D WebGL background scene?",
      answer: "The 3D space scene is built using React Three Fiber and Three.js, isolated and lazy-loaded on the client side. If a user has 'prefers-reduced-motion' enabled, the WebGL Canvas is bypassed completely, safeguarding battery life and performance.",
    },
    {
      id: "faq-4",
      question: "Can I use EquiX for classroom instruction or teams?",
      answer: "Absolutely. Our Academy Team plan provides school-wide team license credentials, curriculum creation wizards, and analytics nodes to trace class progress dynamically.",
    },
  ];

  return (
    <section id="faq" className="py-24 relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:32px_32px] opacity-40 pointer-events-none" />

      <Container className="max-w-4xl flex flex-col items-center">
        {/* Header */}
        <div className="text-center max-w-3xl mb-16 flex flex-col items-center gap-4">
          <Badge variant="primary" className="px-3 py-1">
            Common Inquiries
          </Badge>
          <Heading level={2} variant="primary" className="font-extrabold">
            Frequently Asked Questions
          </Heading>
          <Text variant="lead">
            Curious about our tactile learning philosophy or technical architecture? Check common answers below.
          </Text>
        </div>

        {/* Accordion Component */}
        <Accordion.Root
          type="single"
          collapsible
          className="w-full flex flex-col gap-3"
        >
          {list.map((item) => (
            <Accordion.Item
              key={item.id}
              value={item.id}
              className="glass-panel border border-blue-100 rounded-xl overflow-hidden shadow-md"
            >
              <Accordion.Header className="flex">
                <Accordion.Trigger
                  onClick={() => playSound("click")}
                  className="group flex flex-1 items-center justify-between px-6 py-4.5 text-left text-sm sm:text-base font-semibold font-display text-slate-900 hover:bg-blue-50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 focus:rounded-lg"
                >
                  <span>{item.question}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 group-data-[state=open]:rotate-180 transition-transform duration-300 ease-in-out shrink-0" />
                </Accordion.Trigger>
              </Accordion.Header>

              <Accordion.Content className="data-[state=open]:animate-slide-down data-[state=closed]:animate-slide-up overflow-hidden text-sm text-slate-600 bg-white/70">
                <div className="px-6 py-5 border-t border-blue-100 leading-relaxed">
                  {item.answer}
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </Container>

      {/* Accordion Keyframe Animations inline */}
      <style jsx global>{`
        @keyframes slideDown {
          from { height: 0; }
          to { height: var(--radix-accordion-content-height); }
        }
        @keyframes slideUp {
          from { height: var(--radix-accordion-content-height); }
          to { height: 0; }
        }
        .data-\\[state\\=open\\]\\:animate-slide-down[data-state="open"] {
          animation: slideDown 300ms cubic-bezier(0.87, 0, 0.13, 1);
        }
        .data-\\[state\\=closed\\]\\:animate-slide-up[data-state="closed"] {
          animation: slideUp 300ms cubic-bezier(0.87, 0, 0.13, 1);
        }
      `}</style>
    </section>
  );
}
