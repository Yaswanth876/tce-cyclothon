export type CheckpointCategory = "Start" | "Checkpoint" | "Refreshment" | "Landmark" | "Finish";

export interface RouteCheckpoint {
  id: string;
  number: string;
  title: string;
  description: string;
  distance: string;
  category: CheckpointCategory;
  side: "left" | "right";
  /** Normalized position along the SVG path (0.0 to 1.0) */
  progressAt: number;
  image?: string;
}

export const ROUTE_CHECKPOINTS: RouteCheckpoint[] = [
  {
    id: "cp-01",
    number: "01",
    title: "Starting point",
    description: "Meet at the start for the flag-off and warm-up.",
    distance: "0 KM",
    category: "Start",
    side: "left",
    progressAt: 0.06,
  },
  {
    id: "cp-02",
    number: "02",
    title: "First checkpoint",
    description: "Route marshals guide riders through the opening pace check.",
    distance: "5 KM",
    category: "Checkpoint",
    side: "right",
    progressAt: 0.28,
  },
  {
    id: "cp-03",
    number: "03",
    title: "Refreshment point",
    description: "Find hydration, energy and mechanical support.",
    distance: "10 KM",
    category: "Refreshment",
    side: "left",
    progressAt: 0.5,
  },
  {
    id: "cp-04",
    number: "04",
    title: "Second checkpoint",
    description: "Pass the second timing gate on the return loop.",
    distance: "15 KM",
    category: "Checkpoint",
    side: "right",
    progressAt: 0.72,
  },
  {
    id: "cp-05",
    number: "05",
    title: "Finish line",
    description: "Cross the finish arch and collect your finisher medal and E-Certificate.",
    distance: "21 KM",
    category: "Finish",
    side: "left",
    progressAt: 0.94,
  },
];
