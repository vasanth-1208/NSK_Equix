"use client";

import React from 'react';
import ContinuousLessonLayout from '../common/ContinuousLessonLayout';
import ConceptBlock from '../common/ConceptBlock';
import MultiShapeGrapher from '../common/MultiShapeGrapher';
import InteractiveEquationExplorer from '../common/InteractiveEquationExplorer';
import ComprehensiveFinalQuiz from '../common/ComprehensiveFinalQuiz';

import Circle3D from './Circle3D';
import BicycleWheelLesson from './lessons/BicycleWheelLesson';
import WaterRippleLesson from './lessons/WaterRippleLesson';
import PizzaSlicerLesson from './lessons/PizzaSlicerLesson';
import ClockAngleLesson from './lessons/ClockAngleLesson';

export const CirclesPage = ({ onAwardXP = () => undefined, onNextPage = () => undefined } = {}) => {
  const sections = [
    { id: 'what-is-circle', title: '1. What is a Circle?' },
    { id: 'center-point', title: '2. Center Point (h,k)' },
    { id: 'radius-def', title: '3. Radius (r)' },
    { id: 'diameter-def', title: '4. Diameter (d)' },
    { id: 'circumference-def', title: '5. Circumference' },
    { id: 'pi-definition', title: '6. Understanding Pi (π)' },
    { id: 'arc-sector', title: '7. Pizza Sector Slicer' },
    { id: 'chords-tangents', title: '8. Chords & Tangents' },
    { id: 'circle-equation', title: '9. Circle Equation & Explorer' },
    { id: 'lab', title: '10. MultiShape Geometry Studio' },
    { id: 'concentric-ripples', title: '11. Water Ripple Waves' },
    { id: 'rolling-wheels', title: '12. Bicycle Wheel Rolling' },
    { id: 'clock-rotation', title: '13. Clock Hand Rotation' },
    { id: 'sphere-3d', title: '14. 3D Sphere Section' },
    { id: 'final-quiz', title: '15. Final Module Quiz' }
  ];

  const finalQuizQuestions = [
    {
      question: "What property defines every point along a circle's outer border?",
      options: [
        "They are all at equal distance from the center point",
        "They have equal X coordinates",
        "They lie on straight parallel lines",
        "They form a 90° right angle corner"
      ],
      correctIndex: 0,
      explanation: "All points on a circle border are equidistant from the center!"
    },
    {
      question: "What is the center of the circle equation (x - 3)² + (y - 5)² = 49?",
      options: [
        "(3, 5)",
        "(-3, -5)",
        "(7, 7)",
        "(0, 0)"
      ],
      correctIndex: 0,
      explanation: "Center (h, k) is (3, 5)!"
    },
    {
      question: "If a bicycle wheel has diameter d = 70 cm, what is its radius r?",
      options: [
        "35 cm",
        "140 cm",
        "70 cm",
        "219 cm"
      ],
      correctIndex: 0,
      explanation: "Radius r = d / 2 = 70 / 2 = 35 cm!"
    },
    {
      question: "What is the formula for the circumference of a circle with radius r?",
      options: [
        "C = 2πr",
        "C = πr²",
        "C = 4s",
        "C = r / 2"
      ],
      correctIndex: 0,
      explanation: "Perimeter Circumference C = 2πr!"
    },
    {
      question: "Does the ratio C / d equal Pi (3.14159) for ALL circles?",
      options: [
        "Yes, Pi is a universal constant for all circles",
        "No, larger circles have bigger Pi",
        "No, Pi applies only to spheres",
        "No, Pi equals 4.0 for wheels"
      ],
      correctIndex: 0,
      explanation: "Pi is a universal constant for every circle!"
    },
    {
      question: "At what angle does a tangent line intersect the radius at the point of contact?",
      options: [
        "90° perpendicular angle",
        "45° angle",
        "180° straight angle",
        "360° circular angle"
      ],
      correctIndex: 0,
      explanation: "A tangent line is ALWAYS perpendicular (90°) to the radius!"
    },
    {
      question: "Why do water ripples naturally form perfect circles?",
      options: [
        "Wave speed is equal in all directions from the center",
        "Water naturally flows square",
        "Wind pushes ripples into triangles",
        "Gravity compresses waves sideways"
      ],
      correctIndex: 0,
      explanation: "Equal velocity in 360° directions guarantees an equidistant circle!"
    },
    {
      question: "If a wheel has radius r = 1 meter, how far does it travel in 1 full rotation?",
      options: [
        "2π (~6.28) meters",
        "1 meter",
        "3.14 meters",
        "4 meters"
      ],
      correctIndex: 0,
      explanation: "Circumference C = 2 × π × 1 = 2π ≈ 6.28 meters!"
    }
  ];

  return (
    <ContinuousLessonLayout
      courseTitle="Coordinate Geometry"
      backHref="/courses/coordinate-geometry"
      moduleTitle="Circles & Coordinate Geometry"
      trackBadge="Brilliant Digital Chapter • Module 3"
      bannerGradient="from-indigo-700 via-brand-600 to-blue-700"
      sections={sections}
    >
      
      {/* 1. What is a Circle? */}
      <ConceptBlock
        id="what-is-circle"
        title="1. What is a Circle?"
        definition="A circle is the 2D set of all points in a plane that are at a fixed, constant distance (radius r) from a single central point (h, k)."
        simpleExplanation="Circles are nature's most symmetrical shape, appearing in wheels, coins, lenses, dials, and orbits!"
        formula="(x - h)^2 + (y - k)^2 = r^2"
        workedExample={{
          problem: "A circle centered at (0,0) has radius 5. Is point (3,4) on the circle border?",
          steps: ["3² + 4² = 9 + 16 = 25", "r² = 5² = 25", "25 = 25"],
          solution: "Yes! Point (3,4) lies on the perimeter."
        }}
        realWorldGraphic="⚽"
        realWorldImage="⚽ Stadium Running Track & Ferris Wheel Outer Ring"
        imagePosition="right"
        realWorldStory="A runner sprinting around a circular stadium track maintains equal radius distance from the center field flag."
        realWorldExamplesList={['Boy Running Circular Stadium', 'Bicycle Wheel', 'Ferris Wheel', 'Pizza', 'Coin', 'Water Ripples']}
      />

      {/* 2. Center Point (h, k) */}
      <ConceptBlock
        id="center-point"
        title="2. Center Point (h, k)"
        definition="The center point (h, k) is the interior focal origin of the circle from which all perimeter radii originate."
        workedExample={{
          problem: "Find center of circle (x - 4)² + (y + 2)² = 16.",
          steps: ["h = 4, k = -2"],
          solution: "Center (h, k) = (4, -2)"
        }}
        realWorldGraphic="🎯"
        realWorldImage="🎯 Archery Target Yellow Bullseye Center Point"
        imagePosition="left"
        realWorldStory="Archery targets position the yellow bullseye at the center point from which concentric scoring rings expand outward."
        realWorldExamplesList={['Archery Target Bullseye', 'Ferris Wheel Axle Hub', 'Clock Hand Central Pin']}
      />

      {/* 3. Radius (r) */}
      <ConceptBlock
        id="radius-def"
        title="3. Radius (r)"
        definition="The radius r is the straight line distance from the circle's center point to any point on its perimeter."
        formula="r = \frac{d}{2} = \sqrt{\frac{\text{Area}}{\pi}}"
        workedExample={{
          problem: "If a circle has area 28.27 cm², find radius r.",
          steps: ["Area = πr² = 28.27", "r² = 28.27 / 3.14159 ≈ 9", "r = √9 = 3 cm"],
          solution: "r = 3 cm"
        }}
        realWorldGraphic="🚲"
        realWorldImage="🚲 Bicycle Wheel Steel Spokes & Umbrella Rib Steel"
        imagePosition="full"
        realWorldStory="Bicycle wheel spokes extend outwards as equal radii connecting the central hub axle to the outer metal rim."
        realWorldExamplesList={['Bicycle Wheel Spoke', 'Umbrella Rib Steel', 'Round Dining Table Radius']}
      />

      {/* 4. Diameter (d) */}
      <ConceptBlock
        id="diameter-def"
        title="4. Diameter (d)"
        definition="The diameter d is a straight line passing directly through the center connecting two opposite border points. Diameter is always twice the radius!"
        formula="d = 2r"
        workedExample={{
          problem: "A coin has radius r = 1.2 cm. What is its diameter?",
          steps: ["d = 2 × 1.2 = 2.4 cm"],
          solution: "2.4 cm"
        }}
        realWorldGraphic="🎂"
        realWorldImage="🎂 Measuring Birthday Cake Diameter & Water Pipe Width"
        imagePosition="right"
        realWorldStory="Bakers measure birthday cake diameter across the top center to choose correct round serving boxes."
        realWorldExamplesList={['Measuring Birthday Cake Width', 'Water Pipe Opening Diameter', 'Coin Outer Width']}
      />

      {/* 5. Circumference */}
      <ConceptBlock
        id="circumference-def"
        title="5. Circumference (C)"
        definition="The circumference C is the total distance around the outer boundary perimeter of a circle."
        formula="C = 2\pi r = \pi d"
        workedExample={{
          problem: "Calculate circumference of a hula hoop with radius r = 0.5 meters.",
          steps: ["C = 2 × 3.14159 × 0.5 = 3.14159 meters"],
          solution: "3.14 meters"
        }}
        realWorldGraphic="⭕"
        realWorldImage="⭕ Hula Hoop Perimeter & Ring Finger Circumference"
        imagePosition="left"
        realWorldStory="Athletic track designers measure lane circumference to calculate starting stagger offsets for runners."
        realWorldExamplesList={['Running Track Perimeter', 'Hula Hoop Outer Boundary', 'Ring Finger Circumference']}
      />

      {/* 6. Understanding Pi */}
      <ConceptBlock
        id="pi-definition"
        title="6. Understanding Pi (π)"
        definition="Pi (π) is the constant ratio of any circle's circumference to its diameter: π = C / d ≈ 3.14159."
        formula="\pi = \frac{\text{Circumference}}{\text{Diameter}} \approx 3.14159"
        realWorldGraphic="🥧"
        realWorldImage="🥧 Universal Circle Ratio (C / d = 3.14159...)"
        imagePosition="full"
        realWorldStory="Whether a circle is a tiny coin or a planetary orbit, dividing Circumference by Diameter ALWAYS yields 3.14159!"
      />

      {/* 7. Pizza Sector Slicer */}
      <ConceptBlock
        id="arc-sector"
        title="7. Pizza Sector Slicer & Arc Length"
        definition="A sector is a wedge portion bounded by two radii and an arc. Sector area = (θ/360) × πr²; Arc length = (θ/360) × 2πr."
        realWorldGraphic="🍕"
        realWorldImage="🍕 Large Pizza Slice Wedge & Pie Chart Proportions"
        imagePosition="right"
        realWorldStory="Cutting a pizza into equal slices divides the 360° circle into equal sector areas and crust arc lengths."
        realWorldExamplesList={['Pizza Slice', 'Pie Chart Segment', 'Cake Slice', 'Windshield Wiper Area']}
        simulationComponent={<PizzaSlicerLesson />}
      />

      {/* 8. Chords & Tangents */}
      <ConceptBlock
        id="chords-tangents"
        title="8. Chords, Tangent Lines, and Secants"
        definition="A chord connects two points on a circle. A tangent line touches a circle at EXACTLY one point, forming a 90° angle with the radius!"
        realWorldGraphic="🎸"
        realWorldImage="🎸 Guitar String across Soundhole & Car Tire on Pavement (90° Tangent)"
        imagePosition="left"
        realWorldStory="Guitar strings stretched across the circular soundhole form mathematical chords. Car tires touching flat pavement form tangent lines."
        realWorldExamplesList={['Guitar Strings across Soundhole', 'Car Tire touching Road', 'Arch Bridge Deck Chord']}
      />

      {/* 9. Circle Equation & Standalone Equation Explorer */}
      <ConceptBlock
        id="circle-equation"
        title="9. Circle Equation & Standalone Interactive Equation Explorer"
        definition="The algebraic equation representing a circle centered at (h,k) with radius r: (x - h)² + (y - k)² = r². Use the interactive explorer below to edit equations live or drag blue curve handles!"
        formula="(x - h)^2 + (y - k)^2 = r^2"
        simulationComponent={<InteractiveEquationExplorer initialEquation="x^2+y^2=25" />}
      />

      {/* 10. Interactive MultiShape Geometry Studio */}
      <ConceptBlock
        id="lab"
        title="10. EquiX MultiShape Geometry Studio"
        definition="Click any object in the floating toolbox below (Circle, Radius, Diameter, Tangent, Sector, Chord, Arc, etc.) to inspect definitions, real-world images, and plot high-definition vector figures!"
        simulationComponent={<MultiShapeGrapher initialTool="circle" title="MULTISHAPE GEOMETRY STUDIO" subtitle="" />}
      />

      {/* 11. Water Ripple Waves */}
      <ConceptBlock
        id="concentric-ripples"
        title="11. Concentric Circles & Expanding Water Ripples"
        definition="Dropping a pebble into water produces expanding concentric circular wavefronts with live surface area πr²."
        realWorldGraphic="🌊"
        realWorldImage="🌊 Raindrop Falling on Pond & Concentric Water Ripples"
        imagePosition="right"
        realWorldStory="Raindrops falling on a calm pond generate concentric circular ripples propagating outwards at uniform wave speed."
        simulationComponent={<WaterRippleLesson />}
      />

      {/* 12. Bicycle Wheel Rolling */}
      <ConceptBlock
        id="rolling-wheels"
        title="12. Rolling Circles & Bicycle Tire Distance"
        definition="When a circular wheel rotates N full 360° turns, total ground distance traveled = N × 2πr."
        realWorldGraphic="🚴"
        realWorldImage="🚴 Bicycle Odometer Wheel Rotation Distance Counter"
        imagePosition="left"
        realWorldStory="Bicycle odometers calculate total riding distance by counting wheel rotations N multiplied by tire circumference 2πr."
        simulationComponent={<BicycleWheelLesson />}
      />

      {/* 13. Clock Hand Rotation */}
      <ConceptBlock
        id="clock-rotation"
        title="13. Clock Hands & Angular Rotation"
        definition="Calculating clock hand tip arc length s = (θ/360) × 2πr based on hour hand angular rotation."
        realWorldGraphic="🕰️"
        realWorldImage="🕰️ Wall Clock Hand Circular Arc Sweep"
        imagePosition="full"
        realWorldStory="Clock hands sweep circular arcs every minute, measuring time through angular rotation."
        simulationComponent={<ClockAngleLesson />}
      />

      {/* 14. 3D Sphere Section */}
      <ConceptBlock
        id="sphere-3d"
        title="14. 3D Sphere Cross-Sections"
        definition="Slicing a 3D sphere with a flat plane produces a circular cross-section."
        simulationComponent={<Circle3D />}
      />

      {/* 15. Comprehensive Final Module Quiz */}
      <section id="final-quiz">
        <ComprehensiveFinalQuiz
          moduleTitle="Module 3 Final Chapter Assessment"
          questions={finalQuizQuestions}
          onAwardXP={onAwardXP}
          onNextPage={onNextPage}
        />
      </section>

    </ContinuousLessonLayout>
  );
};

export default CirclesPage;
