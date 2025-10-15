import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Code, Database, Wrench, Users } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Code,
    color: "bg-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    textColor: "text-purple-700",
    skills: ["Python", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frameworks & Libraries",
    icon: Code,
    color: "bg-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    textColor: "text-blue-700",
    skills: [
      "Django",
      "FastAPI",
      "React",
      "Next.js",
      "Svelte",
      "Bootstrap",
      "Pandas",
      "NumPy",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    color: "bg-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    textColor: "text-green-700",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "SQLite"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    color: "bg-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    textColor: "text-orange-700",
    skills: [
      "Git",
      "Docker",
      "Redis",
      "Kafka",
      "Celery",
      "VS Code",
      "JIRA",
      "PyCharm",
    ],
  },
  {
    title: "Soft Skills",
    icon: Users,
    color: "bg-pink-600",
    bgColor: "bg-pink-50",
    borderColor: "border-pink-200",
    textColor: "text-pink-700",
    skills: [
      "Problem-Solving",
      "Team Collaboration",
      "Effective Communication",
      "Quick Learning",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-center text-slate-900 mb-12">
          Technical Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <Card key={category.title} className={`${category.bgColor} border-2 ${category.borderColor} hover:shadow-xl transition-all duration-300 hover:scale-105`}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg ${category.color}`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <span className={category.textColor}>
                      {category.title}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-100">
                        {skill}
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
