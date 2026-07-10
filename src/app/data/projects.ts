import { Project } from "@/app/types";

export const projects: Project[] = [
  {
    title: "AI Healthcare Assistant",
    description:
      "Built an AI-powered healthcare assistant with personalized recommendations for hypertension and diabetes users using RAG and LangChain.",
    techStack: ["Python", "FastAPI", "OpenAI", "LangChain", "ChromaDB"],
    imagePath: "/images/healthcare.png",
    featured: false,
  },
  {
    title: "Buyer Support Chat System",
    description:
      "Developed a real-time customer support system with WebSockets, chatbot automation, human escalation, and order-state workflows.",
    techStack: ["Django", "WebSocket", "Redis", "REST API"],
    imagePath: "/images/chatbot.png",
    featured: false,
  },
  {
    title: "Multi Payment Gateway",
    description:
      "Implemented a flexible payment architecture supporting Razorpay and Pine Labs with transaction tracking, refunds, settlement, and webhook verification.",
    techStack: ["Django", "Python", "REST API", "Pine Labs", "Razorpay"],
    imagePath: "/images/payment.png",
    featured: false,
  },
  {
    title: "Interview Sweeper AI",
    description:
      "Improved AI-based interview email detection using LangSmith observability, spam filtering, email classification, and intelligent matching.",
    techStack: ["Python", "LangSmith", "OpenAI", "Prompt Engineering"],
    imagePath: "/images/interview.png",
    featured: false,
  },
  {
    title: "Inventory Analytics Dashboard",
    description:
      "Built inventory management dashboards with search, filters, heatmaps, low-stock alerts, and analytics for business insights.",
    techStack: ["Django", "PostgreSQL", "REST API", "React"],
    imagePath: "/images/inventory.png",
    featured: false,
  },
];
