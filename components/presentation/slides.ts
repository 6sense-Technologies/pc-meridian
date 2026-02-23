export const SLIDES = [
  { id: "home", title: "" },
  { id: "agile", title: "Our Process — Agile Discipline" },
  { id: "srs", title: "SRS Discipline" },
  { id: "testing", title: "Testing Discipline" },
  { id: "incident", title: "Incident Discipline" },
  { id: "quality", title: "Quality Checks" },
  { id: "transition", title: "Transition Process" },
  { id: "roadmap", title: "High-Level Roadmap" },
  { id: "thankyou", title: "Thank You" },
] as const;

export type SlideId = (typeof SLIDES)[number]["id"];
