import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import { portfolioData } from "../data/mockData";

const Education = () => {
  const { education, certificates } = portfolioData;

  return (
    <section id="education" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Education & Certifications
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              My academic background and professional development journey
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education Section */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Education</h3>
              </div>

              <div className="space-y-6">
                {education.map((edu) => (
                  <Card key={edu.id} className="shadow-md hover:shadow-lg transition-shadow border-0">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-gray-900 leading-tight">
                        {edu.degree}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-700 font-medium">{edu.institution}</span>
                        </div>
                        <Badge variant="outline" className="w-fit">
                          {edu.duration}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Certifications Section */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Certifications</h3>
              </div>

              <div className="space-y-6">
                {certificates.map((cert) => (
                  <Card key={cert.id} className="shadow-md hover:shadow-lg transition-shadow border-0 bg-gradient-to-r from-green-50 to-emerald-50">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-gray-900 leading-tight">
                        {cert.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-700 font-medium">{cert.institution}</span>
                        </div>
                        <Badge className="w-fit bg-green-100 text-green-800">
                          {cert.year}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Achievement Highlight */}
                <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Award className="h-6 w-6" />
                      <h4 className="text-lg font-bold">Professional Achievement</h4>
                    </div>
                    <p className="text-blue-100 leading-relaxed">
                      Successfully completed comprehensive full-stack development programs, 
                      demonstrating proficiency in both frontend and backend technologies 
                      with hands-on project experience.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;