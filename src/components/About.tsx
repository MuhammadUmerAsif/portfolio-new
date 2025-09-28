import React from 'react';
import { Code, Users, Zap, Award } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code className="text-blue-600" size={24} />,
      title: 'Technical Excellence',
      description: 'Expert in Node.js, PostgreSQL, Redis, and modern web technologies with a focus on scalable architecture.'
    },
    {
      icon: <Users className="text-green-600" size={24} />,
      title: 'Team Leadership',
      description: 'Currently leading 8+ developers, mentoring junior engineers, and managing full project lifecycles.'
    },
    {
      icon: <Zap className="text-orange-600" size={24} />,
      title: 'Performance Optimization',
      description: 'Consistently delivered 35-50% performance improvements through strategic optimizations and caching.'
    },
    {
      icon: <Award className="text-purple-600" size={24} />,
      title: 'Proven Results',
      description: 'Successfully delivered 50+ APIs, handling 500K+ daily requests with 99.9% data integrity.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Passionate About Building Scalable Solutions
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                As a Senior Software Engineer with over 3 years of experience, I specialize in 
                backend development and team leadership. Currently leading a development team at 
                Devline Solutions, I focus on architecting scalable systems and mentoring the 
                next generation of developers.
              </p>
              <p>
                My expertise spans across modern technologies including Node.js, Express.js, 
                PostgreSQL, and Redis. I have a proven track record of optimizing system 
                performance, implementing secure authentication mechanisms, and working with 
                microservices architecture.
              </p>
              <p>
                Beyond technical skills, I excel at cross-functional collaboration, agile 
                project management, and delivering high-impact products in fast-paced 
                environments. I'm passionate about clean code, best practices, and continuous learning.
              </p>
            </div>
          </div>

          <div className="grid gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 p-2 bg-white rounded-lg shadow-sm">
                    {highlight.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {highlight.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;