import type { CaseStudy } from "./types";

export const CARFLEX: CaseStudy = {
  meta: {
    slug: "carflex",
    name: "CarFlex",
    tagline: "Used-Car Price Estimation Agent",
    badge: "Case Study · Technical + Product",
    description:
      "A used-car pricing agent that collects listings from AutoTrader.ca and Kijiji and estimates prices with a LightGBM model, automating 80% of a 24/7 manual pricing operation at 93% price accuracy.",
    metrics: [
      { value: "93%", label: "Price accuracy" },
      { value: "80%", label: "Pricing work automated" },
      { value: "5 → 1", label: "People pricing per shift" },
      { value: "~2,500", label: "Listings priced per shift (manual baseline)" },
    ],
    tags: ["LightGBM", "Web Scraping", "FastAPI", "Price Estimation", "Human-in-the-Loop"],
  },
  technical: {
    overview:
      "CarFlex is a pricing agent for a used-car business. It collects live listings from AutoTrader.ca and Kijiji, estimates a market price for each vehicle with a LightGBM model, and exposes the result through an API so that a single reviewer can check accuracy instead of a full team pricing by hand.",
    problem:
      "Pricing used cars by hand is slow and repetitive. A team priced listings around the clock, and a large share of that effort went into vehicles that did not justify it.",
    constraints: [
      "Listings come from two different marketplaces with different structures and quality, so data had to be normalized before it could be modelled",
      "The labelled dataset was modest in size, which limits how complex a model can be before it overfits",
      "Prices drive buying decisions, so the estimate had to be accurate enough that a person could trust it with light review",
      "The system had to run continuously, matching the 24/7 workflow it was replacing",
    ],
    architecture: {
      intro:
        "The agent follows a simple, auditable pipeline: collect, normalize, estimate, and review. Each stage can be checked on its own.",
      steps: [
        { label: "Listing Sources", note: "AutoTrader.ca and Kijiji listings are collected as the raw input." },
        { label: "Collection & Normalization", note: "Listings are cleaned into a consistent set of vehicle features." },
        { label: "LightGBM Price Model", note: "A gradient-boosted model estimates the market price from those features." },
        { label: "Pricing API", note: "Estimates are served through a FastAPI service." },
        { label: "Human Accuracy Review", note: "One reviewer audits the agent's accuracy instead of a full pricing team." },
      ],
    },
    decisions: [
      {
        title: "Why LightGBM?",
        challenge: "The task is tabular regression on a dataset that was not large, and accuracy was the main requirement.",
        decision: "Used a LightGBM gradient-boosted model for price estimation.",
        reasoning:
          "It gave the best accuracy among the options tested, and gradient-boosted trees work well on structured data of this size, where a larger neural model would not have had enough data to pay off.",
        tradeoff: "Less flexible than a deep model if the data grows substantially, and it needs good feature engineering to perform well.",
      },
      {
        title: "Why keep a human reviewer?",
        challenge: "Price estimates affect real purchasing decisions, and any model will have cases where it is wrong.",
        decision: "Automated most of the work but kept one person to review the agent's accuracy.",
        reasoning: "A small review layer catches model drift and bad inputs far more cheaply than a full manual team, while keeping accountability with a person.",
        tradeoff: "Not fully hands-off, but the remaining human effort is a fraction of the original operation.",
      },
      {
        title: "Why source from two marketplaces?",
        challenge: "A single source gives a narrow and potentially biased view of the market.",
        decision: "Collected listings from both AutoTrader.ca and Kijiji.",
        reasoning: "Two sources give broader market coverage and make the estimates less dependent on one platform's pricing habits.",
        tradeoff: "More collection and normalization work, and two sources to keep working as their pages change.",
      },
    ],
    quality: {
      intro: "The result was judged against the work it replaced, not only against model metrics.",
      items: [
        { label: "93%", sub: "Price accuracy" },
        { label: "80%", sub: "Of pricing work automated" },
        { label: "5 → 1", sub: "People per shift reviewing prices" },
      ],
    },
    contribution: [
      "Built the AutoTrader.ca and Kijiji listing collection",
      "Prepared and normalized the vehicle data for modelling",
      "Trained and evaluated the LightGBM price model",
      "Built the pricing API that serves estimates",
    ],
    stack: ["Python", "LightGBM", "FastAPI", "Pandas", "Web Scraping", "REST APIs"],
    lessons:
      "On a modest dataset, a well-fed gradient-boosted model beat more complex options, and the biggest gains came from clean, consistent input data rather than from model tuning. Keeping a small human review step made the system easier to trust than going fully automatic.",
  },
  product: {
    summary:
      "CarFlex replaced a round-the-clock manual pricing operation with an agent that estimates prices automatically, so the team could stop pricing every listing by hand and spend their time checking results.",
    users: {
      who: "The pricing team: five people per shift, working 24/7",
      needs: [
        "Get a reliable price for a listing quickly",
        "Spend effort only where it matters",
        "Be able to trust the estimate enough to act on it",
      ],
    },
    problem:
      "Pricing took time, and not every car was worth that time. The team priced around 2,500 listings per shift, and the manual process could not focus effort on the vehicles that mattered.",
    before: [
      "Five people per shift, running 24/7",
      "Around 2,500 listings priced per shift by hand",
      "Effort spread across every listing, whether or not it justified pricing",
    ],
    goals: [
      "Take the repetitive pricing work off people",
      "Keep price accuracy high enough to trust",
      "Reduce the team needed per shift",
    ],
    decisions: [
      {
        title: "Choose accuracy over model sophistication",
        context: "With a modest amount of data, a bigger model was not guaranteed to be better.",
        decision: "Picked the LightGBM model because it gave the best accuracy for the available data.",
        why: "The business outcome depended on accuracy people could trust, not on using the most advanced technique.",
        tradeoff: "A simpler model has less headroom if the problem or data changes a lot later.",
      },
      {
        title: "Automate most of the work, not all of it",
        context: "A wrong price has a real cost, and no model is right every time.",
        decision: "Targeted automating the bulk of the work and kept one person to review accuracy.",
        why: "This captured most of the savings while keeping a person accountable for quality, which made the team comfortable relying on the agent.",
        tradeoff: "Some human cost remains, but it dropped from five people per shift to one.",
      },
      {
        title: "Measure success in the team's terms",
        context: "Model accuracy alone does not tell the business whether the project worked.",
        decision: "Tracked both price accuracy and how much of the pricing work was actually taken over.",
        why: "Accuracy shows the estimates are trustworthy, and the automation share shows the team's time was really freed up.",
        tradeoff: "Needs a clear baseline of the old process to compare against.",
      },
    ],
    outcomes: [
      { value: "93%", label: "Price accuracy" },
      { value: "80%", label: "Of pricing work automated" },
      { value: "5 → 1", label: "People per shift" },
    ],
    outcomeNotes: [
      "The pricing team went from five people per shift to one person reviewing the agent's accuracy.",
      "The baseline for comparison was a manual operation pricing roughly 2,500 listings per shift.",
    ],
    role: [
      "Framed the project around the pricing team's time and the two success measures: price accuracy and share of work automated",
      "Built the agent end to end, from listing collection to the pricing API",
    ],
    learned:
      "The value was in the work removed, not in the model itself. Framing the project around the team's time and keeping a small review step made it easy for people to adopt the agent instead of working around it.",
  },
};
