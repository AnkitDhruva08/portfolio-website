import { MapPin, Mail, Phone, Github, Linkedin } from "lucide-react";
import { Button } from "./ui/button";

export function Hero() {
  return (
    <section id="home" className="pt-24 pb-16 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          <div className="inline-block mb-6">
            <div className="w-36 h-36 mx-auto rounded-full bg-blue-600 flex items-center justify-center text-white text-5xl shadow-xl">
              AM
            </div>
          </div>
          
          <h1 className="text-slate-900 mb-2">
            Ankit Mishra
          </h1>
          
          <p className="text-blue-600 mb-6">
            Full Stack (Python) Developer
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-600 mb-8">
            <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
              <MapPin className="h-4 w-4 text-blue-600" />
              <span>Udaipur, Rajasthan</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
              <Phone className="h-4 w-4 text-green-600" />
              <a href="tel:+919098821587" className="hover:text-blue-600 transition-colors">
                +91 9098821587
              </a>
            </div>
            <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
              <Mail className="h-4 w-4 text-red-600" />
              <a
                href="mailto:ankit.mishra10021997@gmail.com"
                className="hover:text-blue-600 transition-colors"
              >
                ankit.mishra10021997@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <Button asChild className="bg-blue-600 hover:bg-blue-700 shadow-lg">
              <a
                href="https://github.com/AnkitDhruva08"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </Button>
            <Button asChild variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
              <a
                href="https://linkedin.com/in/ankit-mishra1001"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
