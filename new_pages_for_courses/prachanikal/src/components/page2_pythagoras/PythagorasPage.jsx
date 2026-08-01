"use client";

import React from 'react';
import ContinuousLessonLayout from '../common/ContinuousLessonLayout';
import ConceptBlock from '../common/ConceptBlock';
import ComprehensiveFinalQuiz from '../common/ComprehensiveFinalQuiz';

import MiniPythagorasToolbox from './MiniPythagorasToolbox';
import MovingSquaresProof from './proofs/MovingSquaresProof';
import PaperFoldingProof from './proofs/PaperFoldingProof';
import PuzzleRearrangementProof from './proofs/PuzzleRearrangementProof';
import WaterVolumeProof from './proofs/WaterVolumeProof';
import VoxelBlockBuilderProof from './proofs/VoxelBlockBuilderProof';

import LadderSafetyLesson from './lessons/LadderSafetyLesson';
import StadiumPassLesson from './lessons/StadiumPassLesson';

export const PythagorasPage = ({ onAwardXP = () => undefined, onNextPage = () => undefined } = {}) => {
  const sections = [
    { id: 'right-triangles', title: '1. What is a Right Triangle?' },
    { id: 'proof-1', title: '2. Interactive Proof 1: Moving Squares' },
    { id: 'hypotenuse', title: '3. The Hypotenuse (c)' },
    { id: 'proof-2', title: '4. Interactive Proof 2: Paper Folding' },
    { id: 'the-formula', title: '5. The Theorem (a² + b² = c²)' },
    { id: 'proof-3', title: '6. Interactive Proof 3: Wooden Puzzle' },
    { id: 'conservation-area', title: '7. Conservation of Surface Area' },
    { id: 'proof-4', title: '8. Interactive Proof 4: Water Volume' },
    { id: 'voxel-sum', title: '9. Voxel Block Sum (3² + 4² = 5²)' },
    { id: 'proof-5', title: '10. Interactive Proof 5: Voxel Builder' },
    { id: 'ladder-safety', title: '11. Ladder Safety Angle (4:1 Rule)' },
    { id: 'stadium-pass', title: '12. Football Pitch Pass Vector' },
    { id: 'pythagoras-toolbox', title: '13. Mini Pythagoras Studio Toolbox' },
    { id: 'final-quiz', title: '14. Final Module Quiz' }
  ];

  const finalQuizQuestions = [
    {
      question: "Which angle MUST be present for Pythagoras' Theorem (a² + b² = c²) to apply?",
      options: [
        "Exactly one 90° right angle corner",
        "Three 60° equilateral angles",
        "Two obtuse 120° angles",
        "Any acute angle under 45°"
      ],
      correctIndex: 0,
      explanation: "Pythagoras' Theorem applies exclusively to 90° right-angled triangles!"
    },
    {
      question: "In a right triangle with legs a = 6 cm and b = 8 cm, what is the hypotenuse c?",
      options: [
        "10 cm",
        "14 cm",
        "48 cm",
        "100 cm"
      ],
      correctIndex: 0,
      explanation: "c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm!"
    },
    {
      question: "Which side of a right triangle is ALWAYS the longest side?",
      options: [
        "The Hypotenuse (c) directly opposite the 90° angle",
        "Leg a (the vertical height)",
        "Leg b (the horizontal base)",
        "All three sides are always equal"
      ],
      correctIndex: 0,
      explanation: "The hypotenuse c is always the longest side!"
    },
    {
      question: "What safety base ratio should be used when setting up a ladder against a wall?",
      options: [
        "4:1 Ratio (Base distance = 1/4 ladder height)",
        "1:1 Ratio (45° dangerous incline)",
        "10:1 Ratio (Flat horizontal angle)",
        "2:1 Ratio (60° steep incline)"
      ],
      correctIndex: 0,
      explanation: "OSHA safety guidelines specify the 4:1 ladder safety rule!"
    },
    {
      question: "If a rectangular football field measures 90m long by 60m wide, how long is the diagonal pass path?",
      options: [
        "~108.17 meters",
        "150 meters",
        "120 meters",
        "90 meters"
      ],
      correctIndex: 0,
      explanation: "Diagonal d = √(90² + 60²) = √(8100 + 3600) = √11700 ≈ 108.17m!"
    },
    {
      question: "In the 3-4-5 voxel block proof, why do 9 blocks and 16 blocks merge into 25 blocks?",
      options: [
        "3² (9) + 4² (16) = 25 = 5²",
        "3 + 4 = 7 blocks",
        "3 × 4 = 12 blocks",
        "5 × 5 × 5 = 125 blocks"
      ],
      correctIndex: 0,
      explanation: "The sum of areas 9 + 16 = 25 blocks!"
    }
  ];

  return (
    <ContinuousLessonLayout
      courseTitle="Coordinate Geometry"
      backHref="/courses/coordinate-geometry"
      moduleTitle="Pythagoras' Theorem & Geometric Proofs"
      trackBadge="Brilliant Digital Chapter • Module 2"
      bannerGradient="from-amber-600 via-orange-600 to-yellow-600"
      sections={sections}
    >
      
      {/* 1. What is a Right Triangle? */}
      <ConceptBlock
        id="right-triangles"
        title="1. What is a Right Triangle?"
        definition="A right triangle is a three-sided polygon with exactly one 90° perpendicular corner."
        simpleExplanation="Right triangles form the structural foundation of architecture, roofs, ladders, ramps, and satellite vectors."
        formula="a^2 + b^2 = c^2"
        realWorldGraphic="🏠"
        realWorldImage="🏠 Timber Roof Rafters & Carpenter Steel Square"
        imagePosition="right"
        realWorldStory="Carpenters align roof rafters as right triangles to ensure roofs withstand heavy rain and snowfall loads."
        realWorldExamplesList={['Roof Rafter Timber', 'Carpenter Square', 'Skatepark Ramp', 'Staircase Stringer']}
      />

      {/* 2. Interactive Proof 1: Moving Squares */}
      <section id="proof-1">
        <MovingSquaresProof />
      </section>

      {/* 3. The Hypotenuse (c) */}
      <ConceptBlock
        id="hypotenuse"
        title="3. The Hypotenuse (c)"
        definition="The hypotenuse c is the longest side of a right triangle, situated directly opposite the 90° corner."
        formula="c = \sqrt{a^2 + b^2}"
        workedExample={{
          problem: "Find hypotenuse c when legs are a = 3 and b = 4.",
          steps: ["c² = 3² + 4² = 9 + 16 = 25", "c = √25 = 5"],
          solution: "c = 5 units"
        }}
        realWorldGraphic="📐"
        realWorldImage="📐 TV Screen Diagonal Measurement & Laptop Screen Diagonal"
        imagePosition="left"
        realWorldStory="TV manufacturers measure screen size along the diagonal hypotenuse line connecting opposite display corners."
        realWorldExamplesList={['TV Screen Diagonal', 'Laptop Screen Display', 'Smartphone Screen Size']}
      />

      {/* 4. Interactive Proof 2: Paper Folding */}
      <section id="proof-2">
        <PaperFoldingProof />
      </section>

      {/* 5. The Theorem */}
      <ConceptBlock
        id="the-formula"
        title="5. Pythagoras' Theorem (a² + b² = c²)"
        definition="In any right-angled triangle, the area of the square constructed on the hypotenuse equals the sum of the areas of the squares on the other two legs."
        formula="a^2 + b^2 = c^2"
        realWorldGraphic="📜"
        realWorldImage="📜 Ancient Greek Geometry Papyrus & Euclidean Proof"
        imagePosition="full"
        realWorldStory="Discovered by ancient mathematicians, this equation bridges spatial geometry with numerical algebra."
      />

      {/* 6. Interactive Proof 3: Wooden Puzzle */}
      <section id="proof-3">
        <PuzzleRearrangementProof />
      </section>

      {/* 7. Conservation of Surface Area */}
      <ConceptBlock
        id="conservation-area"
        title="7. Conservation of Surface Area"
        definition="The geometric sum of leg square surface areas (a² + b²) remains equal to hypotenuse square surface area (c²)."
        formula="\text{Area}_A + \text{Area}_B = \text{Area}_C"
        realWorldGraphic="🔲"
        realWorldImage="🔲 Tiled Floor Grid & Architectural Floor Plan"
        imagePosition="right"
        realWorldStory="Architects use area conservation when laying tiles across square room corners."
      />

      {/* 8. Interactive Proof 4: Water Volume Flow */}
      <section id="proof-4">
        <WaterVolumeProof />
      </section>

      {/* 9. Voxel Block Sum */}
      <ConceptBlock
        id="voxel-sum"
        title="9. Voxel Block Sum (3² + 4² = 5²)"
        definition="Visualizing the Pythagorean Triple (3, 4, 5) using unit square building blocks: 9 + 16 = 25."
        formula="3^2 + 4^2 = 5^2 \iff 9 + 16 = 25"
        realWorldGraphic="🧊"
        realWorldImage="🧊 3D Voxel Cubes & Minecraft Block Stacking"
        imagePosition="left"
        realWorldStory="3D video game engines calculate voxel collision boundaries using Pythagorean distance vectors."
      />

      {/* 10. Interactive Proof 5: Voxel Builder */}
      <section id="proof-5">
        <VoxelBlockBuilderProof />
      </section>

      {/* 11. Ladder Safety */}
      <ConceptBlock
        id="ladder-safety"
        title="11. Ladder Safety Angle (OSHA 4:1 Rule)"
        definition="Safety guidelines require setting ladder base distance at 1/4 of total working height to maintain a stable 75° angle."
        realWorldGraphic="🪜"
        realWorldImage="🪜 Construction Worker Extension Ladder against Wall"
        imagePosition="right"
        realWorldStory="Construction workers follow the 4:1 rule to prevent ladders from slipping or tipping backwards."
        simulationComponent={<LadderSafetyLesson />}
      />

      {/* 12. Stadium Pass */}
      <ConceptBlock
        id="stadium-pass"
        title="12. Football Pitch Diagonal Pass Calculator"
        definition="Calculating diagonal cross-pass distance d across a soccer pitch given field length L and field width W."
        realWorldGraphic="⚽"
        realWorldImage="⚽ Stadium Pitch Diagonal Pass Vector"
        imagePosition="left"
        realWorldStory="Quarterbacks and soccer playmakers kick long diagonal passes calculated by hypotenuse flight distance."
        simulationComponent={<StadiumPassLesson />}
      />

      {/* 13. Compact Mini Pythagoras Studio Toolbox */}
      <ConceptBlock
        id="pythagoras-toolbox"
        title="13. Mini Pythagoras Studio Toolbox"
        definition="Explore right triangles, leg squares, hypotenuse vectors, and distance tools interactively in our compact Pythagoras-focused toolbox."
        simulationComponent={<MiniPythagorasToolbox />}
      />

      {/* 14. Comprehensive Final Module Quiz */}
      <section id="final-quiz">
        <ComprehensiveFinalQuiz
          moduleTitle="Module 2 Final Chapter Assessment"
          questions={finalQuizQuestions}
          onAwardXP={onAwardXP}
          onNextPage={onNextPage}
        />
      </section>

    </ContinuousLessonLayout>
  );
};

export default PythagorasPage;
