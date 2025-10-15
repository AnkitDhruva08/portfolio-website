import { Card, CardContent } from "./ui/card";

export function Summary() {
  return (
    <section id="about" className="py-16 px-4 bg-slate-50">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-center text-slate-900 mb-8">
          Professional Summary
        </h2>
        <Card className="bg-white border-2 border-blue-200 shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <CardContent className="pt-6">
            <p className="text-slate-700 leading-relaxed text-lg">
              Results-driven Python Full Stack Developer with <span className="text-blue-600">3+ years of experience</span> in building and
              deploying scalable web applications. Strong expertise in <span className="text-blue-600">Python, Django, FastAPI, PostgreSQL,
              MongoDB, Redis, and Next.js</span>, with proven success in designing RESTful APIs, real-time
              applications. Adept at containerization with Docker, and Agile methodologies. Passionate about
              solving complex problems, optimizing performance, and delivering clean, maintainable code.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
