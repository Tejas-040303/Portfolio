// Public, verified copy only. Vite embeds it at build time.
export const profile = {
  github: "https://github.com/Tejas-040303",
  linkedin: "https://www.linkedin.com/in/tejas-sunil-pawar/",
  email: "tej.pawar04@gmail.com",
};
export const roles = [
  ["Senior Executive", "October 2026 – Present"],
  ["Graduate Engineer Trainee", "October 2025 – September 2026"],
];
export const skills = [
  ["Languages", "Java", "Python", "JavaScript", "BeanShell"],
  ["Frontend", "HTML5", "CSS3", "JavaScript", "React.js"],
  ["Backend", "Node.js", "Express.js"],
  [
    "Identity & security",
    "SailPoint IdentityIQ 8.5",
    "Identity & Access Management",
    "Identity Governance & Administration",
    "Access management",
    "Identity lifecycle management",
    "Provisioning concepts",
  ],
  ["Currently learning", "Generative AI", "Google Cloud Platform", "Vertex AI"],
  ["Development tools", "Git", "GitHub", "VS Code"],
];
export const projects = [
  {
    name: "IRIS AI Assistant",
    repo: "iris-ai-assistant",
    visual: "iris",
    intro:
      "A voice assistant that carries context from one question to the next.",
    stack: ["Python", "FastAPI", "WebSockets", "Docker"],
    problem:
      "A follow-up question can lose its meaning when the assistant treats every message as a new conversation.",
    solution:
      "IRIS transcribes speech, passes recent messages to the model and converts the reply to audio. The core keeps the last five messages as context for each request.",
    contribution:
      "I added the API and speech modules, integrated LLaMA 3.2 and set up Docker for local development.",
    focus:
      "The browser interface supports voice input alongside text chat. Conversation history lives in memory, so it does not persist across restarts.",
  },
  {
    name: "ChefConnect",
    repo: "ChefConnect-BE",
    visual: "chef",
    intro:
      "A marketplace that connects home chefs and customers, from dish selection to order tracking.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    problem:
      "Chefs need to see which orders still need attention while customers need to follow the progress of their meals.",
    solution:
      "The chef view retrieves active orders and separates completed orders that still need payment verification. Customers can review their order history.",
    contribution:
      "I brought the React client and Express backend together in the project repository and documented how to run them.",
    focus:
      "The React order list refreshes every 30 seconds. This keeps the view up to date without a persistent connection, with a short delay before changes appear.",
  },
];
