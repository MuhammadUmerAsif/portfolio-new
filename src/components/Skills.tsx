import React from 'react';
import { Code, Database, Cloud, PenTool as Tool, Cpu, Globe } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code className="text-blue-600" size={24} />,
      skills: ['JavaScript', 'TypeScript', 'Python', 'HTML5', 'CSS3'],
      color: 'blue'
    },
    {
      title: 'Backend Technologies',
      icon: <Cpu className="text-green-600" size={24} />,
      skills: ['Node.js', 'Express.js', 'FastAPI', 'GraphQL', 'REST APIs'],
      color: 'green'
    },
    {
      title: 'Databases',
      icon: <Database className="text-purple-600" size={24} />,
      skills: ['PostgreSQL', 'MySQL', 'Redis', 'MongoDB'],
      color: 'purple'
    },
    {
      title: 'Frontend Technologies',
      icon: <Globe className="text-orange-600" size={24} />,
      skills: ['React', 'Next.js', 'Svelte', 'Tailwind CSS'],
      color: 'orange'
    },
    {
      title: 'Cloud & DevOps',
      icon: <Cloud className="text-cyan-600" size={24} />,
      skills: ['AWS (EC2, RDS, ElastiCache)', 'Docker', 'Kubernetes', 'CI/CD'],
      color: 'cyan'
    },
    {
      title: 'Tools & Others',
      icon: <Tool className="text-red-600" size={24} />,
      skills: ['Git', 'JWT', 'RabbitMQ', 'Prisma ORM', 'Sequelize'],
      color: 'red'
    }
  ];

  const languages = [
    { name: 'English', level: 'Professional' },
    { name: 'Urdu', level: 'Native' },
    { name: 'Punjabi', level: 'Native' }
  ];

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
    cyan: 'from-cyan-500 to-cyan-600',
    red: 'from-red-500 to-red-600'
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive expertise across modern web technologies and development practices
          </p>
        </div>

        {/* Technical Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white rounded-lg shadow-sm">
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-3 py-1 text-sm font-medium text-white rounded-full bg-gradient-to-r ${colorClasses[category.color as keyof typeof colorClasses]} shadow-sm`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Languages Section */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Languages</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {languages.map((language, index) => (
              <div key={index} className="text-center">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {language.name}
                  </h4>
                  <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {language.level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="mt-16 grid md:grid-cols-4 gap-8 text-center">
          {[
            { number: '3+', label: 'Years Experience' },
            { number: '50+', label: 'APIs Developed' },
            { number: '500K+', label: 'Daily Requests Handled' },
            { number: '8+', label: 'Team Members Led' }
          ].map((metric, index) => (
            <div key={index} className="p-6">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                {metric.number}
              </div>
              <div className="text-gray-600 font-medium">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;