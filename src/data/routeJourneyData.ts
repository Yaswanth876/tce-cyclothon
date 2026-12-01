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
    title: "Starting Point",
    description: "Riders assemble at the starting line for the morning flag-off and warm-up.",
    distance: "0 KM",
    category: "Start",
    side: "left",
    progressAt: 0.06,
  },
  {
    id: "cp-02",
    number: "02",
    title: "Checkpoint 01",
    description: "First pace-check and route marshals guiding the peloton through the opening stretch.",
    distance: "5 KM",
    category: "Checkpoint",
    side: "right",
    progressAt: 0.28,
  },
  {
    id: "cp-03",
    number: "03",
    title: "Refreshment Point",
    description: "Hydration station, energy boost, and quick mechanical support for all riders.",
    distance: "10 KM",
    category: "Refreshment",
    side: "left",
    progressAt: 0.5,
  },
  {
    id: "cp-04",
    number: "04",
    title: "Checkpoint 02",
    description: "Second timing gate as cyclists power through the scenic return loop.",
    distance: "15 KM",
    category: "Checkpoint",
    side: "right",
    progressAt: 0.72,
  },
  {
    id: "cp-05",
    number: "05",
    title: "Final Destination",
    description: "Cross the finish arch to celebrate the ride and collect your finisher medal.",
    distance: "20 KM",
    category: "Finish",
    side: "left",
    progressAt: 0.94,
  },
];
