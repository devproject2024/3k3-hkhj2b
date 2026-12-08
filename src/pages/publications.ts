import { img } from "../assets";

type Entry = readonly [title: string, body: string];
interface Page {
  label: string;
  opening: string;
  emphasis: string;
  intro: string;
  image: string;
  alt: string;
  section: string;
  entries: readonly Entry[];
}

export const pages = {
  careers: {
    label: "Careers", opening: "Working at", emphasis: "ARQUENOX.",
    intro: "A designer, an engineer and a market researcher can look at the same problem and notice three different things. Our work depends on making room for all three.",
    image: img.stairs, alt: "Concrete staircase winding around an open centre", section: "Where your work fits",
    entries: [
      ["Product & engineering", "Turn an unclear brief into a working tool. A useful portfolio tells the story of one decision, the constraints behind it and what happened when people used the result."],
      ["Research & analysis", "Bring a question you have tried to answer with evidence. Explain how you chose a comparison, which assumptions mattered and what would make you revise your conclusion."],
      ["Design & operations", "Show a handoff, a workflow or an interface you helped make clearer. The details that saved someone a repeated step often tell the most interesting story."],
    ],
  },
  blog: {
    label: "Blog", opening: "Studio", emphasis: "notes.",
    intro: "Short reads on the choices behind a product, from the first sketch to the day someone else takes it over.",
    image: img.paper, alt: "Folded paper casting shadows across a model", section: "From the notebook",
    entries: [
      ["Start with the awkward handoff", "Before sketching a dashboard, follow one piece of work between two people. A reconciled figure in a spreadsheet might be copied into a message, checked over a call and entered again in a report. Each transfer tells you something the interface alone cannot. Prototype the handoff first and ask both people to try it with yesterday’s work."],
      ["Design the empty screen first", "A finished dashboard looks convincing with a full set of sample rows. Its first real user often sees none. Write the empty screen while the workflow is still on paper. Can the reader tell whether they need to add data, change a filter or wait for an import? Those three situations deserve different answers."],
      ["Leave a decision trail", "When two designs both work, save the rejected sketch alongside the chosen one. Record the constraint that settled the choice. A future maintainer can then tell whether a change in traffic, staffing or available data gives the other option a second life."],
    ],
  },
  research: {
    label: "Research", opening: "Open", emphasis: "questions.",
    intro: "A working collection of research methods for evaluating data, testing assumptions and deciding what to examine next.",
    image: img.stones, alt: "Balanced stones arranged into a small sculpture", section: "Research methods",
    entries: [
      ["How fresh is a number?", "Separate the time an event happened from the time its record arrived. Compare both timestamps over a representative period and inspect the longest delays. A daily average can hide the one hour when a team needs a figure most."],
      ["What would change the result?", "Write down a conclusion and list its assumptions. Change one input at a time, then change the two most influential inputs together. Keep a record of the combinations that reverse the conclusion. They define the next evidence worth gathering."],
      ["Can someone reproduce the comparison?", "Keep the source date, units, exclusions and transformation steps beside each chart. Ask a second reader to rebuild a single point. Differences in their result often uncover a definition that everyone believed was already shared."],
    ],
  },
  founders: {
    label: "Founders", opening: "The founding", emphasis: "idea.",
    intro: "ARQUENOX brings investment, trading, financial services and software into the same conversation. Each discipline asks a different question of the same decision.",
    image: img.arch, alt: "Sunlit terracotta arch framing a passage", section: "Principles behind the company",
    entries: [
      ["Put the brief in plain language", "Describe who needs the work, the decision it supports and the constraint that matters most. A shared brief gives specialists a way to challenge each other’s assumptions."],
      ["Keep the feedback close", "A first delivery creates an opportunity to observe. Comparing what people actually do with the original brief helps determine what to keep, revise or retire."],
    ],
  },
  faq: {
    label: "FAQ", opening: "Common", emphasis: "questions.",
    intro: "A starting point for understanding the disciplines and preparing a project brief.",
    image: img.wall, alt: "An arched doorway set in a plaster wall", section: "Questions & answers",
    entries: [
      ["What does ARQUENOX work on?", "The company brings together investment, trading, financial services and software development. Each discipline has a dedicated overview on this site."],
      ["Does a software project have to involve finance?", "No. The software practice covers digital products, web and mobile applications, integrations and internal tools across industries."],
      ["What belongs in a first project brief?", "Describe the people who will use the product, the task they need to complete and the systems already involved. Add any deadlines, accessibility requirements and examples of the current workflow."],
      ["How does a software engagement progress?", "The four phases are Discover, Design, Build and Evolve. The Software page sets out the activities and handover material for each phase."],
    ],
  },
} satisfies Record<string, Page>;

export type PageKey = keyof typeof pages;
