import React from "react";
import { Button } from "./ui/button";
import { Github, ExternalLink, Mail, Linkedin } from "lucide-react";
import { portfolioData } from "../data/mockData";

const Hero = () => {
  const { profile } = portfolioData;

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4 leading-tight">
              {profile.name}
            </h1>
            <p className="text-2xl md:text-3xl text-blue-600 font-semibold mb-2">
              {profile.title}
            </p>
            <p className="text-lg text-gray-600 mb-8">
              📍 {profile.location}
            </p>
          </div>

          <div className="mb-12">
            <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
              Passionate Frontend Developer specializing in React.js and modern JavaScript technologies. 
              Creating scalable, high-performance web applications with exceptional user experiences.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              onClick={() => scrollToSection('contact')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
            <Button 
              variant="outline" 
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 text-lg border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              View My Projects
            </Button>
          </div>

          <div className="flex justify-center space-x-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-full hover:bg-blue-50"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-full hover:bg-blue-50"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href={profile.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-full hover:bg-blue-50"
            >
              <ExternalLink className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;