import React from 'react';
import { Heart, Code } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 mb-8 px-6 py-3 bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors duration-200"
          >
            <span>Back to Top</span>
            <div className="w-4 h-4 border-l-2 border-b-2 border-white transform rotate-45"></div>
          </button>
          
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-2">Muhammad Umer Asif</h3>
            <p className="text-gray-400">Senior Software Engineer</p>
          </div>


          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400">
                © 2025 Muhammad Umer Asif. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-gray-400">
                <a href="#about" className="hover:text-white transition-colors">About</a>
                <a href="#experience" className="hover:text-white transition-colors">Experience</a>
                <a href="#projects" className="hover:text-white transition-colors">Projects</a>
                <a href="#contact" className="hover:text-white transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;