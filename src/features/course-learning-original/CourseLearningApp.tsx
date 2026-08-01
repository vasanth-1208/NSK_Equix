"use client";

import App from "./App.jsx";

type CourseLearningAppProps = {
  initialActivePage: "separation" | "pythagoras" | "circles";
};

export function CourseLearningApp({ initialActivePage }: CourseLearningAppProps) {
  return <App initialActivePage={initialActivePage} />;
}

export default CourseLearningApp;
