import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Code, Palette, Database, Settings } from "lucide-react";
import { portfolioData } from "../data/mockData";

const Skills = () => {
  const { skills } = portfolioData;

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code className="h-6 w-6" />,
      skills: skills.frontend,
      color: "bg-blue-100 text-blue-800"
    },
    {
      title: "Styling & Design",
      icon: <Palette className="h-6 w-6" />,
      skills: skills.styling,
      color: "bg-green-100 text-green-800"
    },
    {
      title: "Backend & Database",
      icon: <Database className="h-6 w-6" />,
      skills: skills.backend,
      color: "bg-purple-100 text-purple-800"
    },
    {
      title: "Tools & Technologies",
      icon: <Settings className="h-6 w-6" />,
      skills: skills.tools,
      color: "bg-orange-100 text-orange-800"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Technical Skills
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable web applications
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border-0">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-xl text-gray-900">
                    <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                      {category.icon}
                    </div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex} 
                        className={`${category.color} hover:scale-105 transition-transform cursor-default font-medium px-3 py-1`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Always Learning
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  As a frontend developer, I stay updated with the latest technologies and best practices. 
                  Currently expanding my expertise in advanced React patterns, performance optimization, 
                  and modern development workflows.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;