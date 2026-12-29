// Edit your contact details here. Empty values show as "not added yet".
export const contact = { whatsapp: "", email: "", linkedin: "", github: "" }; // whatsapp: digits only, with country code

export const categories = ["AI Creations", "Web Development", "AI & Automation", "Creative Design"] as const;
export type Project = {
  name: string; category: (typeof categories)[number]; type: string; status: "Portfolio work" | "In progress" | "Placeholder";
  summary: string; details: string; tools: string[];
  image?: string; video?: string; demo?: string; repo?: string; // files go in /public/projects
};

export const projects: Project[] = [
  { name: "Microtech Clinical Lab", category: "AI Creations", type: "AI Advertisement", status: "Portfolio work",
    summary: "Healthcare promotions and awareness campaigns.", tools: ["Google Flow", "ChatGPT"],
    details: "Healthcare promotional videos and awareness campaigns created using AI-powered presenters, cinematic scenes, and advertising scripts." },
  { name: "Life Insurance Advertisement Campaign", category: "AI Creations", type: "AI Video Production", status: "Portfolio work",
    summary: "Presenter-led financial promotions.", tools: ["Google Flow", "ChatGPT"],
    details: "Professional financial promotional advertisements focused on investment planning, insurance protection, and presenter-led storytelling." },
  { name: "Personal Web Development Portfolio", category: "Web Development", type: "Web Development", status: "In progress",
    summary: "This website.", tools: ["Next.js", "React", "Tailwind CSS"],
    details: "A responsive personal portfolio showcasing professional skills, projects, and digital capabilities." },
  { name: "AI Workflow Automation", category: "AI & Automation", type: "Automation", status: "In progress",
    summary: "Intelligent workflows and integrations.", tools: ["n8n", "APIs", "AI platforms"],
    details: "Exploring intelligent workflows, AI integrations, and business process automation." },
  { name: "Brand and poster design", category: "Creative Design", type: "Design", status: "Placeholder",
    summary: "Add logos, posters, thumbnails and banners.", tools: ["Canva"],
    details: "Placeholder. Replace with a real logo, brand identity, poster, thumbnail or banner project." },
];

export const skills: [string, string[]][] = [
  ["AI & Creative", ["ChatGPT", "Google AI Studio", "Google Flow", "Prompt Engineering"]],
  ["Development", ["HTML", "CSS", "JavaScript", "React", "Next.js"]],
  ["Automation", ["n8n", "API Integration", "Workflow Automation"]],
  ["Design", ["Canva", "Graphic Design", "Branding"]],
  ["Video", ["CapCut", "AI Video Production", "Video Editing"]],
  ["Marketing", ["Meta Ads", "Digital Marketing", "Social Media Marketing"]],
  ["Business", ["Microsoft Excel", "AI-assisted Excel workflows"]],
];

export const services = [
  ["AI Advertisement Production", "Scripted, presenter-led ads for products and services."],
  ["AI Video & Image Creation", "Generated scenes and visuals shaped to your brand."],
  ["Promotional Video Editing", "Tight CapCut edits for campaigns and festivals."],
  ["Graphic Design & Branding", "Logos, posters and a consistent visual identity."],
  ["Website Development", "Responsive sites built with React and Next.js."],
  ["Landing Page Development", "One focused page for one offer."],
  ["AI Workflow Automation", "n8n workflows that take over repetitive tasks."],
  ["Digital Marketing Support", "Meta Ads and social media assistance."],
];
