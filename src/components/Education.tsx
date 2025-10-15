import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { GraduationCap, Award } from "lucide-react";
import { Separator } from "./ui/separator";

const education = [
  {
    degree: "MCA – Master of Computer Application",
    institution: "Vindhya Institute of Technology and Science, Satna",
    period: "2019 – 2022",
    grade: "CGPA: 8.2",
  },
  {
    degree: "B.Sc (Computer Science)",
    institution: "PG College Satna (APS University)",
    period: "2016 – 2019",
    grade: "CGPA: 5.8",
  },
];

const certifications = [
  "Certified Python Developer – Naresh IT, Hyderabad",
  "JavaScript for Web Development – Naresh IT, Hyderabad",
  "Full Stack Web Development Bootcamp – Naresh IT",
];

const hobbies = [
  "Exploring new technologies & frameworks",
  "Traveling & playing cricket",
];

export function Education() {
  return (
    <section id="education" className="py-16 px-4 bg-slate-50">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-center text-slate-900 mb-12">
          Education & Certifications
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education */}
          <div>
            <h3 className="text-slate-900 mb-4 flex items-center gap-2">
              <div className="p-2 rounded-lg bg-purple-600">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-purple-700">
                Education
              </span>
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <Card key={index} className="bg-purple-50 border-2 border-purple-200 hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-purple-700">
                      {edu.degree}
                    </CardTitle>
                    <p className="text-slate-600">{edu.institution}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between text-slate-700">
                      <span>{edu.period}</span>
                      <Badge className="bg-purple-600 hover:bg-purple-700">
                        {edu.grade}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-slate-900 mb-4 flex items-center gap-2">
              <div className="p-2 rounded-lg bg-blue-600">
                <Award className="h-5 w-5 text-white" />
              </div>
              <span className="text-blue-700">
                Certifications
              </span>
            </h3>
            <Card className="bg-blue-50 border-2 border-blue-200 hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {certifications.map((cert, index) => (
                    <li key={index} className="flex gap-2 text-slate-700">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <Separator className="my-12 bg-slate-300" />

        <div className="max-w-xl mx-auto">
          {/* Hobbies */}
          <div>
            <h3 className="text-slate-900 mb-4 text-center text-green-700">
              Hobbies & Interests
            </h3>
            <Card className="bg-green-50 border-2 border-green-200 hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {hobbies.map((hobby, index) => (
                    <li key={index} className="flex gap-2 text-slate-700">
                      <span className="text-green-600 mt-1">•</span>
                      <span>{hobby}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
