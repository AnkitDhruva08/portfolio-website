import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { FolderGit2 } from "lucide-react";

const projectColors = [
  { bg: "bg-purple-600", cardBg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
  { bg: "bg-blue-600", cardBg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
  { bg: "bg-green-600", cardBg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
  { bg: "bg-orange-600", cardBg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700" },
  { bg: "bg-indigo-600", cardBg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-700" },
  { bg: "bg-pink-600", cardBg: "bg-pink-50", border: "border-pink-200", text: "text-pink-700" },
  { bg: "bg-teal-600", cardBg: "bg-teal-50", border: "border-teal-200", text: "text-teal-700" },
];

const projects = [
  {
    title: "NoMinnows",
    description: "Premium Freelance Marketplace for Agencies",
    details:
      "Designed a scalable freelancing platform with secure authentication, project management, and payment workflows.",
    tech: ["FastAPI", "Next.js", "PostgreSQL", "Redis", "Docker"],
  },
  {
    title: "Employee Management System",
    description: "Full-stack HR Management Platform",
    details:
      "Built a full-stack HR management platform with role-based dashboards, leave management, and reporting.",
    tech: ["Django", "PostgreSQL", "Redis", "React"],
  },
  {
    title: "PhD Incentive Generator",
    description: "Automated Incentive System",
    details:
      "Automated incentive system for research contributions with dynamic calculation and reporting.",
    tech: ["Django", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Task Management System",
    description: "Real-time Project Tracking Dashboard",
    details:
      "Real-time project tracking dashboard with task assignment, progress monitoring, and team collaboration features.",
    tech: ["Django", "PostgreSQL"],
  },
  {
    title: "YouTube Data Fetcher",
    description: "Automated Data Extraction Tool",
    details:
      "Automated YouTube data extraction & Excel reporting with API integration and data visualization.",
    tech: ["Python", "API", "React"],
  },
  {
    title: "E-Commerce Platform",
    description: "Scalable Shopping Platform",
    details:
      "Scalable shopping platform with authentication, product catalog, shopping cart, and payment integration.",
    tech: ["Django", "MongoDB", "React"],
  },
  {
    title: "Chat Application",
    description: "Real-time Communication Platform",
    details:
      "Real-time chat with authentication, message history, and user presence indicators.",
    tech: ["Django", "PostgreSQL", "React"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-center text-slate-900 mb-12">
          Key Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const color = projectColors[index % projectColors.length];
            return (
              <Card
                key={project.title}
                className={`hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col ${color.cardBg} border-2 ${color.border}`}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg ${color.bg}`}>
                      <FolderGit2 className="h-5 w-5 text-white" />
                    </div>
                    <span className={color.text}>
                      {project.title}
                    </span>
                  </CardTitle>
                  <p className="text-slate-600">{project.description}</p>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <p className="text-slate-700 mb-4">{project.details}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge 
                        key={tech} 
                        variant="secondary"
                        className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
