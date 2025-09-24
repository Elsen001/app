import React from "react";
import { Github, Linkedin, ExternalLink, Heart } from "lucide-react";
import { portfolioData } from "../data/mockData";

const Footer = () => {
  const { profile } = portfolioData;
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <Github className="h-5 w-5" />,
      href: profile.github,
      label: "GitHub"
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      href: profile.linkedin,
      label: "LinkedIn"
    },
    {
      icon: <ExternalLink className="h-5 w-5" />,
      href: profile.portfolio,
      label: "Portfolio"
    }
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">{profile.name}</h3>
            <p className="text-gray-400 mb-6">{profile.title}</p>
            
            <div className="flex justify-center space-x-6">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 flex items-center justify-center gap-2">
              © {currentYear} {profile.name}. Made with{" "}
              <Heart className="h-4 w-4 text-red-500" /> using React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;