"use client";

import React from 'react';
import ContinuousLessonLayout from '../common/ContinuousLessonLayout';
import ConceptBlock from '../common/ConceptBlock';
import InteractiveEquationExplorer from '../common/InteractiveEquationExplorer';
import ComprehensiveFinalQuiz from '../common/ComprehensiveFinalQuiz';

import PlaygroundFriendsLesson from './lessons/PlaygroundFriendsLesson';
import RobotDeliveryLesson from './lessons/RobotDeliveryLesson';
import TreasureMapLesson from './lessons/TreasureMapLesson';
import DroneFlightLesson from './lessons/DroneFlightLesson';
import FireDispatchLesson from './lessons/FireDispatchLesson';
import SpaceSatelliteLesson from './lessons/SpaceSatelliteLesson';

export const MeasuringSeparationPage = ({ onAwardXP = () => undefined, onNextPage = () => undefined } = {}) => {
  const sections = [
    { id: 'distance-def', title: '1. What is Distance?' },
    { id: 'points-life', title: '2. Points in Daily Life' },
    { id: 'coordinates', title: '3. Cartesian Coordinates & Equation Explorer' },
    { id: 'horizontal-dist', title: '4. Horizontal Distance' },
    { id: 'vertical-dist', title: '5. Vertical Distance' },
    { id: 'diagonal-dist', title: '6. Diagonal Distance' },
    { id: 'playground', title: '7. Playground Explorer' },
    { id: 'comparing', title: '8. Distance Proximity' },
    { id: 'shortest-path', title: '9. Shortest Path Robot' },
    { id: 'fire-dispatch', title: '10. 911 Emergency Dispatch' },
    { id: 'treasure-map', title: '11. Treasure Island Dig' },
    { id: 'drone-flight', title: '12. Drone Flight Path' },
    { id: 'satellite-orbit', title: '13. Space Satellite Orbit' },
    { id: 'final-quiz', title: '14. Final Module Quiz' }
  ];

  const finalQuizQuestions = [
    {
      question: "Which statement about straight-line distance between two points is correct?",
      options: [
        "It is always a non-negative scalar length",
        "It becomes negative when walking backwards",
        "It depends strictly on the order of points",
        "It equals zero for any two distinct points"
      ],
      correctIndex: 0,
      explanation: "Distance between two points is always a non-negative scalar length!"
    },
    {
      question: "In the coordinate point (7, 2), which number represents horizontal position?",
      options: [
        "7 (the X coordinate)",
        "2 (the Y coordinate)",
        "9 (the sum of X and Y)",
        "14 (the product of X and Y)"
      ],
      correctIndex: 0,
      explanation: "The first coordinate is always X (horizontal position)!"
    },
    {
      question: "What are the coordinates of the origin point where X and Y axes intersect?",
      options: [
        "(0, 0)",
        "(1, 1)",
        "(10, 10)",
        "(-1, -1)"
      ],
      correctIndex: 0,
      explanation: "The origin is defined as (0, 0)!"
    },
    {
      question: "What is the horizontal distance between (3, 8) and (10, 8)?",
      options: [
        "7 units",
        "13 units",
        "8 units",
        "5 units"
      ],
      correctIndex: 0,
      explanation: "|10 - 3| = 7 units!"
    },
    {
      question: "What is the vertical distance between (5, 2) and (5, 11)?",
      options: [
        "9 units",
        "5 units",
        "13 units",
        "7 units"
      ],
      correctIndex: 0,
      explanation: "|11 - 2| = 9 units!"
    },
    {
      question: "If Δx = 6 and Δy = 8, what is the diagonal Euclidean distance d?",
      options: [
        "10 units",
        "14 units",
        "48 units",
        "100 units"
      ],
      correctIndex: 0,
      explanation: "√(6² + 8²) = √(36 + 64) = √100 = 10 units!"
    },
    {
      question: "Why is direct Euclidean flight distance shorter than street grid distance?",
      options: [
        "Straight line segment is the shortest path between 2 points",
        "Street grid routes eliminate turns",
        "Direct flight paths reverse direction",
        "Manhattan distance eliminates vertical legs"
      ],
      correctIndex: 0,
      explanation: "In Euclidean geometry, the straight line segment is always the shortest path!"
    },
    {
      question: "If Earth's radius is R = 6,371 km and a satellite orbits at altitude h = 20,200 km, what is its total radial distance from Earth's core?",
      options: [
        "26,571 km",
        "20,200 km",
        "13,829 km",
        "12,742 km"
      ],
      correctIndex: 0,
      explanation: "Total core distance = R + h = 6,371 km + 20,200 km = 26,571 km!"
    }
  ];

  return (
    <ContinuousLessonLayout
      courseTitle="Coordinate Geometry"
      backHref="/courses/coordinate-geometry"
      moduleTitle="Measuring Separation & 2D/3D Distance"
      trackBadge="Brilliant Digital Chapter • Module 1"
      bannerGradient="from-brand-600 via-brand-500 to-indigo-600"
      sections={sections}
    >
      
      {/* 1. What is Distance? */}
      <ConceptBlock
        id="distance-def"
        title="1. What is Distance?"
        definition="Distance is the scalar length of the straight path connecting two points in space. It measures how far apart two objects are regardless of direction."
        simpleExplanation="Distance is always positive or zero. The shortest distance between any two points is always a straight line segment."
        formula="d = |\text{Path Length}|"
        formulaBreakdown={[
          { symbol: 'd', meaning: 'Straight-line distance (always non-negative)' },
          { symbol: 'Path', meaning: 'Line segment connecting Point A to Point B' }
        ]}
        workedExample={{
          problem: "A runner starts at 0m and finishes at 100m on a straight track. Find distance.",
          steps: ["d = |100 - 0| = 100 meters"],
          solution: "100 meters"
        }}
        realWorldGraphic="🏃"
        realWorldImage="🏃 Straight Walking Track & Google Maps GPS Walking Directions"
        imagePosition="right"
        realWorldStory="When you check walking directions on Google Maps, the app computes straight-line vector distance vs street walking path length to estimate travel time."
        realWorldExamplesList={['Walking Path to School', 'Google Maps GPS Navigation', 'School Playground Track', 'Delivery Service Route']}
      />

      {/* 2. Points in Daily Life */}
      <ConceptBlock
        id="points-life"
        title="2. Points in Daily Life"
        definition="A mathematical point represents an exact position with zero length, width, or depth."
        simpleExplanation="In daily life, locations like houses, bus stops, and landmark pins are represented as point coordinates (X, Y)."
        formula="P = (x, y)"
        formulaBreakdown={[
          { symbol: 'x', meaning: 'Horizontal position offset from origin' },
          { symbol: 'y', meaning: 'Vertical position offset from origin' }
        ]}
        workedExample={{
          problem: "Point A is at (3, 4). What does 3 represent?",
          steps: ["First coordinate in (x, y) is x", "x = 3 units East of origin (0,0)"],
          solution: "3 units East on the horizontal axis"
        }}
        realWorldGraphic="📍"
        realWorldImage="📍 GPS Navigation Pins & Pirate Island Treasure Target"
        imagePosition="left"
        realWorldStory="Every GPS coordinate on your smartphone pins down your exact point location anywhere on Earth!"
        realWorldExamplesList={['GPS Navigation Pin', 'Pirate Treasure Map Target', 'Video Game Map Marker']}
      />

      {/* 3. Cartesian Coordinates & Interactive Equation Explorer */}
      <ConceptBlock
        id="coordinates"
        title="3. Understanding Cartesian Coordinates & Interactive Equation Explorer"
        definition="The Cartesian coordinate system uses two perpendicular axes (X-axis and Y-axis) intersecting at origin (0,0) to uniquely pinpoint locations and plot algebraic equations."
        simpleExplanation="Positive X goes right, negative X goes left. Positive Y goes up, negative Y goes down."
        formula="(x, y) \text{ relative to } (0, 0)"
        workedExample={{
          problem: "Find distance from Origin (0,0) to Point (4,3).",
          steps: ["Δx = 4 - 0 = 4", "Δy = 3 - 0 = 3", "d = √(4² + 3²) = √25 = 5"],
          solution: "5 units"
        }}
        realWorldGraphic="🗺️"
        realWorldImage="🗺️ Radar Tracking Screen & Architect Blueprint Grid"
        imagePosition="full"
        realWorldStory="Video game developers use 2D and 3D coordinate planes to move player characters across the screen when you move control joysticks."
        realWorldExamplesList={['Radar Tracking Screen', 'Architect Building Blueprint', 'City Grid Address System']}
        simulationComponent={<InteractiveEquationExplorer initialEquation="2x + 1" />}
      />

      {/* 4. Horizontal Distance */}
      <ConceptBlock
        id="horizontal-dist"
        title="4. Horizontal Distance"
        definition="Horizontal distance is the absolute difference between the X-coordinates of two points when their Y-coordinates are equal."
        formula="\Delta x = |x_2 - x_1|"
        workedExample={{
          problem: "Find horizontal distance between (2, 5) and (9, 5).",
          steps: ["y₁ = 5, y₂ = 5 (equal height)", "Δx = |9 - 2| = 7"],
          solution: "7 units"
        }}
        realWorldGraphic="🌉"
        realWorldImage="🌉 Highway Bridge Support Pillars & Running Track Straightaway"
        imagePosition="right"
        realWorldStory="Road construction teams calculate horizontal distance span between support pillars along flat highway sections."
        realWorldExamplesList={['Bridge Pier Span', 'Running Track Straightaway', 'Fence Post Separation']}
      />

      {/* 5. Vertical Distance */}
      <ConceptBlock
        id="vertical-dist"
        title="5. Vertical Distance"
        definition="Vertical distance is the absolute difference between the Y-coordinates of two points when their X-coordinates are equal."
        formula="\Delta y = |y_2 - y_1|"
        workedExample={{
          problem: "Find vertical distance between an elevator at Floor 2 (4, 2) and Floor 10 (4, 10).",
          steps: ["x₁ = 4, x₂ = 4", "Δy = |10 - 2| = 8"],
          solution: "8 floors"
        }}
        realWorldGraphic="🛗"
        realWorldImage="🛗 Skyscraper Elevator Shaft & Hot Air Balloon Altitude"
        imagePosition="left"
        realWorldStory="Elevator engineers calculate vertical shaft travel distance required to transport passengers safely to top floors."
        realWorldExamplesList={['Skyscraper Elevator Shaft', 'Mineshaft Depth', 'Hot Air Balloon Altitude']}
      />

      {/* 6. Diagonal Distance */}
      <ConceptBlock
        id="diagonal-dist"
        title="6. Diagonal Distance & Vector Legs"
        definition="When two points differ in both X and Y coordinates, the straight-line separation forms a diagonal line segment. The horizontal change Δx and vertical change Δy form perpendicular vector legs."
        formula="d = \sqrt{\Delta x^2 + \Delta y^2}"
        workedExample={{
          problem: "Point A is at (1,1) and Point B is at (4,5). Find Δx, Δy, and diagonal distance d.",
          steps: ["Δx = |4 - 1| = 3", "Δy = |5 - 1| = 4", "d = √(3² + 4²) = √25 = 5"],
          solution: "d = 5 units"
        }}
        realWorldGraphic="⚽"
        realWorldImage="⚽ Soccer Pitch Cross Pass Vector & Direct Airplane Flight Route"
        imagePosition="full"
        realWorldStory="Soccer players kick diagonal cross-passes across the field by projecting width and length distances."
        realWorldExamplesList={['Soccer Cross Pass', 'Airplane Direct Flight Path', 'Park Shortcut Trail']}
      />

      {/* 7. Playground Explorer */}
      <ConceptBlock
        id="playground"
        title="7. Playground Separation & Closest Friend"
        definition="Measuring straight-line separation vectors between multiple children moving across an illustrated playground park."
        realWorldGraphic="🎡"
        realWorldImage="🎡 Children Playground Park & Distance Vector Radar"
        imagePosition="right"
        realWorldStory="As kids move around the playground, distance vectors update in real-time to highlight who is closest."
        simulationComponent={<PlaygroundFriendsLesson />}
      />

      {/* 8. Distance Proximity */}
      <ConceptBlock
        id="comparing"
        title="8. Comparing Distances & Proximity"
        definition="Comparing multiple distance vectors from a central reference point to determine which object is nearest or farthest."
        workedExample={{
          problem: "Phone is at (0,0). Router A is 3.0m away; Router B is 2.83m away. Which router is closer?",
          steps: ["Compare distances: 2.83 < 3.0"],
          solution: "Router B is closer"
        }}
        realWorldGraphic="📶"
        realWorldImage="📶 Wi-Fi Tower Signal Handover & Uber Driver Dispatch"
        imagePosition="left"
        realWorldStory="Used in wireless mobile networks to automatically connect your phone to the nearest Wi-Fi router or cellular tower."
        realWorldExamplesList={['Wi-Fi Tower Connection', 'Cellular Base Station Handover', 'Uber Driver Dispatch']}
      />

      {/* 9. Shortest Path Robot */}
      <ConceptBlock
        id="shortest-path"
        title="9. Shortest Path: Direct Flight vs Street Grid"
        definition="Comparing direct Euclidean straight-line distance against Manhattan street grid turn distance."
        realWorldGraphic="🤖"
        realWorldImage="🤖 Aerial Delivery Drone Flying Direct over City Street Grid"
        imagePosition="full"
        realWorldStory="Aerial delivery drones save travel time by taking direct Euclidean paths over city street grids."
        simulationComponent={<RobotDeliveryLesson />}
      />

      {/* 10. 911 Emergency Dispatch */}
      <ConceptBlock
        id="fire-dispatch"
        title="10. Nearest Object & 911 Emergency Dispatch"
        definition="Automatic 911 dispatch algorithms calculate vector distance from emergency locations to all active fire stations to select the fastest responder."
        realWorldGraphic="🚒"
        realWorldImage="🚒 City 911 Emergency Fire Station Dispatch System"
        imagePosition="right"
        realWorldStory="Selecting the nearest fire station minimizes response travel time and saves critical minutes."
        simulationComponent={<FireDispatchLesson />}
      />

      {/* 11. Treasure Island Dig */}
      <ConceptBlock
        id="treasure-map"
        title="11. Distance on Maps & Pirate Treasure Dig"
        definition="Using coordinate grid references on an illustrated island beach scene to dig for hidden gold chests."
        realWorldGraphic="🏴‍☠️"
        realWorldImage="🏴‍☠️ Pirate Treasure Chest Island Map Coordinates"
        imagePosition="left"
        realWorldStory="Pirate map coordinates guide treasure hunters to dig at exact target positions on tropical islands."
        simulationComponent={<TreasureMapLesson />}
      />

      {/* 12. Drone Flight Path */}
      <ConceptBlock
        id="drone-flight"
        title="12. Drone Flight Path Checkpoints & Airspace"
        definition="Plotting multi-checkpoint flight paths in aerial airspace while measuring total flight distance and avoiding restricted airport zones."
        realWorldGraphic="🛸"
        realWorldImage="🛸 Aerial Drone Checkpoint Navigation & Battery Range"
        imagePosition="full"
        realWorldStory="Delivery drones navigate multi-checkpoint routes while monitoring total flight range and battery reserve."
        simulationComponent={<DroneFlightLesson />}
      />

      {/* 13. Space Satellite Orbit */}
      <ConceptBlock
        id="satellite-orbit"
        title="13. Space Satellite Orbit & Radial Separation"
        definition="A satellite orbiting Earth at altitude h has total radial separation from Earth's core equal to Earth's radius R plus altitude h."
        realWorldGraphic="🛰️"
        realWorldImage="🛰️ GPS Satellite Orbiting Earth with Altitude Vector"
        imagePosition="right"
        realWorldStory="SpaceX Starlink satellites maintain minimum radial separation altitude above Earth's atmosphere to avoid orbital decay."
        simulationComponent={<SpaceSatelliteLesson />}
      />

      {/* 14. Comprehensive Final Module Quiz */}
      <section id="final-quiz">
        <ComprehensiveFinalQuiz
          moduleTitle="Module 1 Final Chapter Assessment"
          questions={finalQuizQuestions}
          onAwardXP={onAwardXP}
          onNextPage={onNextPage}
        />
      </section>

    </ContinuousLessonLayout>
  );
};

export default MeasuringSeparationPage;
