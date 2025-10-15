import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Python Developer",
    company: "Atlantick Solutions Pvt. Ltd.",
    location: "Udaipur, Rajasthan",
    period: "Apr 2025 – Present",
    current: true,
    achievements: [
      "Developing scalable backend systems with Django, FastAPI, Kafka, Celery, and Redis.",
      "Optimized PostgreSQL queries improving app performance by 30%.",
      "Integrated Docker + Docker Compose for seamless environment setup.",
      "Collaborating in Agile sprints, ensuring timely project delivery.",
    ],
  },
  {
    title: "Python Developer",
    company: "Audix Consulting Software Solutions Pvt. Ltd.",
    location: "Udaipur, Rajasthan",
    period: "Aug 2023 – Feb 2025",
    current: false,
    achievements: [
      "Built backend APIs with Django & Node.js; developed dynamic UI in Svelte.",
      "Automated PhD incentive workflows, reducing manual effort significantly.",
      "Improved query performance in PostgreSQL & MongoDB.",
      "Integrated third-party APIs for automation and data exchange.",
      "Conducted debugging, optimization, and code reviews.",
    ],
  },
  {
    title: "Python Full Stack Developer",
    company: "Sun Bright Software Solutions Pvt. Ltd. (Eenadu Television)",
    location: "Remote",
    period: "Apr 2023 – Aug 2023",
    current: false,
    achievements: [
      "Developed and maintained Django + PostgreSQL + MongoDB web apps.",
      "Enhanced advertisement booking system efficiency with optimized backend logic.",
      "Built responsive UI components using Bootstrap & JavaScript.",
      "Designed & implemented RESTful APIs for automation.",
    ],
  },
  {
    title: "Software Developer Trainee",
    company: "Vector India",
    location: "Remote",
    period: "Nov 2022 – Apr 2023",
    current: false,
    achievements: [
      "Assisted in web development, debugging, and testing.",
      "Worked on database management & API development.",
    ],
  },
  {
    title: "Full Stack Developer Intern",
    company: "Naresh IT, Hyderabad",
    location: "Hyderabad",
    period: "Mar 2022 – Nov 2022",
    current: false,
    achievements: [
      "Built an E-Commerce platform using Django & MongoDB.",
      "Created RESTful APIs & integrated React front-end.",
      "Developed a real-time MCQ platform with authentication.",
    ],
  },
];

const colors = [
  { bg: "bg-purple-600", border: "border-purple-500", text: "text-purple-600" },
  { bg: "bg-blue-600", border: "border-blue-500", text: "text-blue-600" },
  { bg: "bg-green-600", border: "border-green-500", text: "text-green-600" },
  { bg: "bg-orange-600", border: "border-orange-500", text: "text-orange-600" },
  { bg: "bg-indigo-600", border: "border-indigo-500", text: "text-indigo-600" },
];

export function Experience() {
  return (
    <section id="experience" className="py-16 px-4 bg-slate-50">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-center text-slate-900 mb-12">
          Professional Experience
        </h2>
        <div className="space-y-6 relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-1 bg-blue-300 hidden md:block"></div>
          
          {experiences.map((exp, index) => {
            const color = colors[index % colors.length];
            return (
              <Card key={index} className={`hover:shadow-xl transition-all duration-300 bg-white border-l-4 ${color.border} relative md:ml-16`}>
                {/* Timeline dot */}
                <div className={`absolute -left-[4.5rem] top-8 w-8 h-8 rounded-full ${color.bg} border-4 border-white shadow-lg hidden md:block`}></div>
                
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                    <div>
                      <CardTitle className="flex items-center gap-2 mb-2">
                        <div className={`p-2 rounded-lg ${color.bg}`}>
                          <Briefcase className="h-5 w-5 text-white" />
                        </div>
                        <span className={color.text}>
                          {exp.title}
                        </span>
                      </CardTitle>
                      <p className="text-slate-700">
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      {exp.current && (
                        <Badge className="w-fit bg-green-600 hover:bg-green-700">
                          Current
                        </Badge>
                      )}
                      <div className="flex items-center gap-2 text-slate-600">
                        <Calendar className="h-4 w-4 text-blue-600" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="h-4 w-4 text-red-600" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex gap-2 text-slate-700">
                        <span className={`${color.text} mt-1.5`}>•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
