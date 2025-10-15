import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Mail, Phone, MapPin, Github, Linkedin, Download } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-center text-slate-900 mb-12">
          Get In Touch
        </h2>
        <Card className="bg-slate-50 border-2 border-slate-200 shadow-xl">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-white border border-slate-200 hover:shadow-md transition-all duration-300">
                  <div className="p-2 rounded-lg bg-purple-600">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600">Email</p>
                    <a
                      href="mailto:ankit.mishra10021997@gmail.com"
                      className="text-slate-900 hover:text-blue-600 transition-colors"
                    >
                      ankit.mishra10021997@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-white border border-slate-200 hover:shadow-md transition-all duration-300">
                  <div className="p-2 rounded-lg bg-green-600">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600">Phone</p>
                    <a
                      href="tel:+919098821587"
                      className="text-slate-900 hover:text-blue-600 transition-colors"
                    >
                      +91 9098821587
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-white border border-slate-200 hover:shadow-md transition-all duration-300">
                  <div className="p-2 rounded-lg bg-teal-600">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600">Location</p>
                    <p className="text-slate-900">Udaipur, Rajasthan</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-white border border-slate-200 hover:shadow-md transition-all duration-300">
                  <div className="p-2 rounded-lg bg-orange-600">
                    <Github className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600">GitHub</p>
                    <a
                      href="https://github.com/AnkitDhruva08"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-900 hover:text-blue-600 transition-colors"
                    >
                      AnkitDhruva08
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-white border border-slate-200 hover:shadow-md transition-all duration-300">
                  <div className="p-2 rounded-lg bg-blue-600">
                    <Linkedin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600">LinkedIn</p>
                    <a
                      href="https://linkedin.com/in/ankit-mishra1001"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-900 hover:text-blue-600 transition-colors"
                    >
                      ankit-mishra1001
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <Button asChild className="bg-blue-600 hover:bg-blue-700 shadow-lg flex items-center gap-2">
                <a
                  href="https://drive.google.com/file/d/1neO5cz0gCdprvH4by-1F39WLkmaAXrwF/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
