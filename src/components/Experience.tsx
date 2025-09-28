import React from 'react';
import { Calendar, MapPin, TrendingUp } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "Team Lead",
      company: "Devline Solutions",
      location: "Lahore, Pakistan",
      period: "Dec 2024 — Present",
      current: true,
      achievements: [
        "Leading a team of 8+ developers and managing full project lifecycles across multiple client environments",
        "Architected and deployed scalable backend services using Node.js, PostgreSQL, and Redis, reducing system latency by 35%",
        "Designed and implemented infrastructure using AWS services: EC2, RDS, ElastiCache-Redis",
        "Implemented Docker-based CI/CD pipelines, automated backups, and server monitoring",
        "Mentored junior engineers, conducted code reviews, and led agile sprint planning to ensure timely delivery"
      ]
    },
    {
      title: "Software Engineer",
      company: "Logix Contact Pvt Limited",
      location: "Lahore, Pakistan",
      period: "Jun 2023 — Nov 2024",
      current: false,
      achievements: [
        "Developed 50+ robust REST APIs using Express.js, boosting data processing speed by 40%",
        "Improved database performance in MySQL/PostgreSQL, optimizing query response times by 40%",
        "Implemented microservices architecture, enhancing system scalability by 50% and reducing deployment times by 20%",
        "Collaborated with cross-functional teams to deliver projects with a 35% improvement in delivery efficiency"
      ]
    },
    {
      title: "Associate Software Engineer",
      company: "ILSA Interactive",
      location: "Lahore, Pakistan",
      period: "Jun 2022 — Jun 2023",
      current: false,
      achievements: [
        "Deep understanding of Express.js in Node.js, proficient in creating server-side applications capable of handling 500,000+ requests per day",
        "Designed and implemented authentication mechanisms, ensuring 99.9% data integrity with JWT",
        "Integrated Redis caching for faster response times, improving application performance by 50%",
        "Collaborated with front-end teams for seamless API integrations and optimized system performance"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Professional Experience
          </h2>
          <div className="w-20 h-1 bg-blue-700 mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Over 3 years of progressive growth in software engineering, from individual contributor to team leadership
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-0.5 w-0.5 h-full bg-blue-200"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                } items-start md:items-center`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-700 rounded-full border-4 border-white shadow-md z-10"></div>

                {/* Content */}
                <div className={`w-full md:w-1/2 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6">
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      {exp.current && (
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">
                          Current Position
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {exp.title}
                    </h3>
                    <h4 className="text-lg font-semibold text-blue-700 mb-3">
                      {exp.company}
                    </h4>

                    <div className="flex flex-col sm:flex-row gap-4 mb-4 text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span className="text-sm">{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        <span className="text-sm">{exp.location}</span>
                      </div>
                    </div>

                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start gap-3">
                          <TrendingUp size={16} className="text-blue-700 mt-1 flex-shrink-0" />
                          <span className="text-gray-700 text-sm leading-relaxed">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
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

export default Experience;