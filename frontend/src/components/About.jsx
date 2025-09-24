import React from "react";
import { Card, CardContent } from "./ui/card";
import { portfolioData } from "../data/mockData";

const About = () => {
  const { profile, softSkills } = portfolioData;

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Professional Summary
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg mb-8">
                {profile.summary}
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <span className="font-semibold text-gray-900 w-20">Email:</span>
                  <a href={`mailto:${profile.email}`} className="text-blue-600 hover:underline">
                    {profile.email}
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-gray-900 w-20">Phone:</span>
                  <span className="text-gray-700">{profile.phone}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-gray-900 w-20">Location:</span>
                  <span className="text-gray-700">{profile.location}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Core Strengths
              </h3>
              <div className="space-y-4">
                {softSkills.map((skill, index) => (
                  <Card key={index} className="border-l-4 border-l-blue-600 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <p className="text-gray-700 font-medium">{skill}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-8">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Languages</h4>
                <div className="space-y-3">
                  {portfolioData.languages.map((lang, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">{lang.language}</span>
                      <span className="text-blue-600 font-semibold">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;