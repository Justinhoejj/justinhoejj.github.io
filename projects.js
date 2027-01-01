const projects = [
  {
    id: "ward",
    name: "WARD",
    launch: { label: "Open WARD", url: "https://ward-live-app-547670026881.asia-southeast1.run.app/" },
    category: "Apps",
    year: "2026",
    theme: "navy",
    mark: ["Video", "Tracking", "Occupancy"],
    summary: "Measure foot traffic in recorded video. Draw a line to count crossings or mark an area to track occupancy.",
    detail: "WARD turns a video clip into data you can query. Mark a doorway to count people passing through, or track how many people are in a space over time. You can preview a clip before signing in with Google to run the analysis.",
    tags: ["Video analysis", "Python", "Cloud Run"],
    links: [],
  },
  {
    id: "mahjong-clock",
    name: "Mahjong Clock",
    launch: { label: "Open clock", url: "./mahjong/" },
    category: "Apps",
    year: "2023",
    theme: "cobalt",
    mark: ["Players", "Timer", "Sounds"],
    summary: "Track time for four mahjong players at one table. Tap a seat or use a keyboard shortcut to log a turn.",
    detail: "The interface gives each seat its own controls and sound settings around a shared turn timer. Players can adjust the time limit, start or reset the clock, and assign a keyboard shortcut to each seat.",
    tags: ["JavaScript", "Web Components"],
    links: [{ label: "View on GitHub", url: "https://github.com/Justinhoejj/mahjong_clock" }],
  },
  {
    id: "propaplot",
    name: "Propaplot",
    category: "Apps",
    year: "2026",
    theme: "slate",
    mark: ["Telegram", "Storytelling", "AI"],
    summary: "An interactive story on Telegram. Play an executive facing a client’s last-minute request and decide what to say or do next.",
    detail: "Do you ask the client what changed, offer a compromise, or walk away? You type your own response. Propaplot remembers your earlier choices and uses them to shape the next scene. I built the bot in Python, with AWS Lambda handling each turn and DynamoDB saving the conversation between sessions.",
    tags: ["Telegram", "OpenAI", "Python", "AWS Lambda", "DynamoDB"],
    links: [],
  },
  {
    id: "serverless-telebot",
    name: "Serverless Telegram Bot Template",
    category: "Developer tooling",
    year: "2026",
    theme: "slate",
    mark: ["Terraform", "Lambda", "API Gateway"],
    summary: "A Terraform starter for deploying Telegram bots with AWS Lambda and API Gateway.",
    detail: "The template packages the infrastructure for a basic serverless Telegram bot. The repository includes an architecture overview, setup instructions, and Terraform configuration as a starting point for other bots.",
    tags: ["Terraform", "AWS Lambda", "API Gateway"],
    links: [{ label: "View on GitHub", url: "https://github.com/Justinhoejj/severless-telebot-template" }],
  },
  {
    id: "abacus",
    name: "ABACUS Expense Bot",
    category: "Apps",
    year: "2025",
    theme: "slate",
    mark: ["Telegram", "ABACUS", "Expenses"],
    summary: "A Telegram bot for keeping track of personal expenses.",
    detail: "ABACUS brings expense tracking into Telegram. The Python bot runs on an AWS serverless backend using Lambda, API Gateway, and DynamoDB, with Terraform managing the infrastructure.",
    tags: ["Python", "Telegram", "AWS"],
    links: [{ label: "View on GitHub", url: "https://github.com/Justinhoejj/abacus-telebot" }],
  },
  {
    id: "terraform-telebots",
    name: "Terraform, Telebots & the Art of Shipping Infrastructure",
    category: "Talks",
    year: "2026",
    theme: "cobalt",
    mark: ["Terraform", "AWS", "Telegram"],
    summary: "An NUS Hackers talk that uses a Telegram bot to demonstrate infrastructure provisioning on AWS.",
    detail: "I gave this talk at NUS Hackers’ Friday Hacks. The session covered Terraform fundamentals through a hands-on Telegram bot deployment on AWS and closed with a look at how AI could change infrastructure workflows.",
    tags: ["Infrastructure as code", "AWS", "NUS Hackers"],
    links: [
      { label: "NUS Hackers event page", url: "https://www.nushackers.org/2026/09/friday-hacks-301/" },
      { label: "Related Terraform template", url: "https://github.com/Justinhoejj/severless-telebot-template" },
    ],
  },
  {
    id: "technical-analysis",
    name: "Technical Analysis Simulator",
    category: "Data",
    year: "2021",
    theme: "navy",
    mark: ["Prices", "Indicators", "Simulation"],
    summary: "A Streamlit app for exploring cryptocurrency indicators and simulating trades using historical data.",
    detail: "The simulator computes technical indicators, charts price data, and shows the hypothetical trades behind each strategy’s results. The project also included email subscriptions for price movements.",
    tags: ["Python", "Streamlit", "pandas"],
    links: [
      { label: "Simulator on GitHub", url: "https://github.com/Justinhoejj/Technical-Analysis-Simulator" },
      { label: "Related BTC analysis notebooks", url: "https://github.com/Justinhoejj/BTC-Technical-Analysis" },
    ],
  },
];

const repositories = [
  {
    "name": "abacus-telebot",
    "url": "https://github.com/Justinhoejj/abacus-telebot",
    "language": "Python",
    "fork": false
  },
  {
    "name": "alpha",
    "url": "https://github.com/Justinhoejj/alpha",
    "language": null,
    "fork": false
  },
  {
    "name": "BTC-Technical-Analysis",
    "url": "https://github.com/Justinhoejj/BTC-Technical-Analysis",
    "language": "Jupyter Notebook",
    "fork": false
  },
  {
    "name": "CVWO",
    "url": "https://github.com/Justinhoejj/CVWO",
    "language": "Ruby",
    "fork": false
  },
  {
    "name": "mahjong_clock",
    "url": "https://github.com/Justinhoejj/mahjong_clock",
    "language": "JavaScript",
    "fork": false
  },
  {
    "name": "pe",
    "url": "https://github.com/Justinhoejj/pe",
    "language": null,
    "fork": false
  },
  {
    "name": "ped",
    "url": "https://github.com/Justinhoejj/ped",
    "language": null,
    "fork": false
  },
  {
    "name": "servc_assignment",
    "url": "https://github.com/Justinhoejj/servc_assignment",
    "language": "TypeScript",
    "fork": false
  },
  {
    "name": "servc_assignment_backend",
    "url": "https://github.com/Justinhoejj/servc_assignment_backend",
    "language": "TypeScript",
    "fork": false
  },
  {
    "name": "severless-telebot-template",
    "url": "https://github.com/Justinhoejj/severless-telebot-template",
    "language": "HCL",
    "fork": false
  },
  {
    "name": "Technical-Analysis-Simulator",
    "url": "https://github.com/Justinhoejj/Technical-Analysis-Simulator",
    "language": "Python",
    "fork": false
  },
  {
    "name": "testScheduler",
    "url": "https://github.com/Justinhoejj/testScheduler",
    "language": "Python",
    "fork": false
  },
  {
    "name": "Best-README-Template",
    "url": "https://github.com/Justinhoejj/Best-README-Template",
    "language": null,
    "fork": true
  }
];
