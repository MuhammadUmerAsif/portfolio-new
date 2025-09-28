import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const Education: React.FC = () => {
  const education = {
    degree: "Bachelor's in Software Engineering",
    institution: "The University of Lahore",
    location: "Lahore, Pakistan",
    period: "Sep 2018 — Aug 2022",
    description: "Comprehensive program covering software development, algorithms, data structures, and system design principles."
  };

  const certifications = [
    {
      title: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      status: "In Progress",
      description: "Cloud architecture and AWS services implementation"
    },
    {
      title: "Node.js Professional Certification",
      issuer: "Professional Development",
      status: "Completed",
      description: "Advanced Node.js development and best practices"
    },
    {
      title: "Microservices Architecture",
      issuer: "Industry Training",
      status: "Completed",
      description: "Design and implementation of microservices systems"
    }
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Education & Certifications
          </h2>
          <div className="w-20 h-1 bg-blue-700 mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Strong academic foundation combined with continuous professional development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center gap-3">
              <GraduationCap size={28} className="text-blue-700" />
              Education
            </h3>
            
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl p-6 border border-blue-100">
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                {education.degree}
              </h4>
              <h5 className="text-lg font-semibold text-blue-700 mb-4">
                {education.institution}
              </h5>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-4 text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span className="text-sm">{education.period}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span className="text-sm">{education.location}</span>
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed">
                {education.description}
              </p>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center gap-3">
              <Award size={28} className="text-blue-700" />
              Certifications
            </h3>
            
            <div className="space-y-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-xl p-6 hover:bg-blue-50 transition-all duration-300 border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-semibold text-gray-900">
                      {cert.title}
                    </h4>
                    <span
                      className={`px-3 py-1 text-xs font-medium rounded-full ${
                        cert.status === 'Completed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {cert.status}
                    </span>
                  </div>
                  <p className="text-blue-700 font-medium mb-2">
                    {cert.issuer}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Development */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
            Continuous Learning & Development
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap size={32} className="text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Technical Training
              </h4>
              <p className="text-gray-600 text-sm">
                Regular participation in advanced technical workshops and training programs
              </p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={32} className="text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Industry Certifications
              </h4>
              <p className="text-gray-600 text-sm">
                Pursuing relevant industry certifications to stay current with best practices
              </p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 bg-purple-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap size={32} className="text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Mentorship
              </h4>
              <p className="text-gray-600 text-sm">
                Active mentoring of junior developers and knowledge sharing within teams
              </p>
            </div>
          </div>
        </div>
                {/* Growth Metrics */}
        <div className="mt-16 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Professional Growth Impact
          </h3>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '25+', label: 'Training Hours/Month', color: 'text-blue-600' },
              { number: '8+', label: 'Developers Mentored', color: 'text-green-600' },
              { number: '3', label: 'Certifications Pursuing', color: 'text-purple-600' },
              { number: '100%', label: 'Team Knowledge Sharing', color: 'text-orange-600' }
            ].map((metric, index) => (
              <div key={index} className="p-4">
                <div className={`text-3xl md:text-4xl font-bold ${metric.color} mb-2`}>
                  {metric.number}
                </div>
                <div className="text-gray-600 font-medium text-sm">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Philosophy */}
        <div className="mt-12 text-center">
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-4xl mx-auto">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">
              Learning Philosophy
            </h4>
            <p className="text-gray-600 leading-relaxed">
              "Technology evolves rapidly, and staying relevant requires a commitment to continuous learning. 
              I believe in not just keeping up with industry trends, but actively contributing to the knowledge 
              base through mentorship, open-source contributions, and sharing insights with the developer community. 
              Every challenge is an opportunity to learn, and every solution is a chance to teach."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;