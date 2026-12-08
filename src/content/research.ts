import freshness from "./research/data-freshness.md?raw";

type ResearchEntry = {
  slug: string;
  title: string;
  summary: string;
  sample?: boolean;
  content:
    | { kind: "markdown" | "text"; body: string }
    | { kind: "pdf"; url: string; filename: string };
};

export const research: ResearchEntry[] = [
  {
    slug: "data-freshness",
    title: "Measuring data freshness",
    summary: "A synthetic case study on the reporting delays a daily average can hide.",
    sample: true,
    content: { kind: "markdown", body: freshness },
  },
];
