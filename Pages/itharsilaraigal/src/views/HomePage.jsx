import React from 'react';
import MathCanvasHero from '../components/MathCanvasHero';
import MathBackground from '../components/MathBackground';
import FormulaShowcase from '../components/FormulaShowcase';
import MathematicianQuotes from '../components/MathematicianQuotes';
import FeaturedMathematicians from '../components/FeaturedMathematicians';
import MathGallery from '../components/MathGallery';
import MarqueeSection from '../components/MarqueeSection';
import FeaturesSection from '../components/FeaturesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import StatisticsSection from '../components/StatisticsSection';
import CTASection from '../components/CTASection';

export default function HomePage({ data, setActiveTab }) {
  return (
    <div className="w-full min-h-screen bg-white">
      
      {/* 1. HERO SECTION */}
      <MathCanvasHero
        stats={data.stats}
        onStartLearning={() => setActiveTab('achievements')}
        onExploreCourses={() => {
          const formulaEl = document.getElementById('formulas');
          if (formulaEl) formulaEl.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 2. MATHEMATICAL BACKGROUND WRAPPER FOR MID-SECTION CONTENT */}
      <MathBackground>
        
        {/* 3. FORMULA SHOWCASE */}
        <FormulaShowcase formulas={data.formulas || []} />

        {/* 4. MATHEMATICIAN QUOTES */}
        <MathematicianQuotes quotes={data.quotes || []} />

        {/* 5. FEATURED MATHEMATICIANS */}
        <FeaturedMathematicians mathematicians={data.mathematicians || []} />

        {/* 6. MATH IMAGE GALLERY */}
        <MathGallery galleryItems={data.gallery || []} />

      </MathBackground>

      {/* 7. MARQUEE SECTION */}
      <MarqueeSection />

      <MathBackground>
        
        {/* 8. FEATURES SECTION */}
        <FeaturesSection />

        {/* 9. TESTIMONIALS */}
        <TestimonialsSection testimonials={data.testimonials || []} />

      </MathBackground>

      {/* 10. STATISTICS SECTION */}
      <StatisticsSection stats={data.stats} />

      {/* 11. CALL TO ACTION */}
      <CTASection
        onGetStarted={() => setActiveTab('achievements')}
        onBrowseCourses={() => {
          const formulaEl = document.getElementById('formulas');
          if (formulaEl) formulaEl.scrollIntoView({ behavior: 'smooth' });
        }}
      />

    </div>
  );
}
