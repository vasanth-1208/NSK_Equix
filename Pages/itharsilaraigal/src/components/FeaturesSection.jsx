import React from 'react';
import { 
  Bot, 
  LineChart, 
  Box, 
  Zap, 
  Gamepad2, 
  Trophy, 
  Award, 
  BarChart3, 
  Target, 
  BrainCircuit,
  Sparkles
} from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: Bot,
      title: "AI Math Tutor",
      desc: "Get instantaneous, step-by-step problem breakdown & hints tailored to your cognitive learning pace."
    },
    {
      icon: LineChart,
      title: "Interactive Graphs",
      desc: "Plot multivariable curves, gradient vectors, and polar equations in real-time with dynamic parameter sliders."
    },
    {
      icon: Box,
      title: "3D Geometry Visualizer",
      desc: "Rotate, slice, and project complex 3D polyhedra, Mobius strips, and Riemannian manifold surfaces."
    },
    {
      icon: Zap,
      title: "Instant Assessment",
      desc: "Automated LaTeX proof verification and immediate diagnostic scoring on every problem set."
    },
    {
      icon: Gamepad2,
      title: "Gamified Learning",
      desc: "Earn XP points, unlock rare mathematical achievements, maintain daily streaks, and levels."
    },
    {
      icon: Trophy,
      title: "Global Leaderboards",
      desc: "Compete with peers across class, school, regional, and worldwide student rankings."
    },
    {
      icon: Award,
      title: "Verifiable Certificates",
      desc: "Receive cryptographic, verifiable certificates upon completing advanced course tracks."
    },
    {
      icon: BarChart3,
      title: "Deep Learning Analytics",
      desc: "Track weekly study velocity, accuracy rates, and topic mastery radars with detailed charts."
    },
    {
      icon: Target,
      title: "Progress Tracking",
      desc: "Monitor your course milestone completion, exercise counts, and assignment timelines seamlessly."
    },
    {
      icon: BrainCircuit,
      title: "Adaptive Learning Engine",
      desc: "Algorithmic problem difficulty adjustment that dynamically targets and strengthens your weak topics."
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-brand-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-brand-600" />
            <span>Platform Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Engineered for Mathematical Mastery
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            EquiX combines cutting-edge AI tutors, 3D spatial visualizers, and cognitive gamification into a unified ecosystem.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="glass-card rounded-3xl p-8 glass-card-hover group border border-blue-100 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 text-brand-600 flex items-center justify-center border border-blue-200/80 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300 shadow-sm">
                    <Icon className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Explore Feature</span>
                  <span>→</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
