export const services = [
  {
    id: "logistics",
    caseId: "logistics",
    title: "Routing & logistics",
    image: "logistics.webp",
    video: "logistics.mp4",
    description:
      "Plan delivery routes around vehicle capacity, travel times and customer schedules.",
    question: "Which stops should each driver visit, and in what order?",
    inputs: [
      "Stops and delivery windows",
      "Travel times between stops",
      "Vehicle capacity and driver shifts",
    ],
    comparison:
      "Compare the current routes with a new plan. Check total distance, late deliveries and the length of each shift.",
  },
  {
    id: "inventory",
    caseId: "inventory",
    title: "Inventory planning",
    image: "inventory.webp",
    video: "inventory.mp4",
    description: "Decide what to stock, where to keep it and when to reorder.",
    question: "How much stock should each location keep when demand varies?",
    inputs: [
      "Demand history by item and location",
      "Supplier lead times",
      "Stock levels, costs and service targets",
    ],
    comparison:
      "Test different reorder points against past demand. Compare stockouts, average stock on hand and the cost of holding it.",
  },
  {
    id: "production",
    caseId: "manufacturing",
    title: "Production scheduling",
    image: "production-strategy.webp",
    video: "production strategy.mp4",
    description:
      "Schedule jobs around machine availability, setup times and due dates.",
    question: "In what order should jobs run on each machine?",
    inputs: [
      "Jobs and due dates",
      "Machine calendars and processing times",
      "Setup times and task dependencies",
    ],
    comparison:
      "Compare two schedules on late orders, changeovers and idle time. Check what happens when an urgent order arrives.",
  },
  {
    id: "strategic",
    caseId: "strategic",
    title: "Strategic planning",
    image: "energy.webp",
    video: "energy.mp4",
    description:
      "Compare capacity and investment choices across different demand scenarios.",
    question: "Which capacity decisions still work if demand changes?",
    inputs: [
      "Capacity and investment options",
      "Budget and operating limits",
      "Demand scenarios",
    ],
    comparison:
      "Run each option through the same scenarios. Identify when capacity runs short and which commitments would be hardest to reverse.",
  },
];
export type ServiceInfo = (typeof services)[number];
export const email = "dmaragno@outlook.it";
export const profiles = {
  linkedin: "https://www.linkedin.com/in/donato-maragno/",
  github: "https://github.com/donato-maragno",
  scholar: "https://scholar.google.com/citations?hl=en&user=2fEV-iIAAAAJ",
  university:
    "https://abs.uva.nl/research/phd-research/alumni/donato-maragno.html",
};
