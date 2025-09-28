import React from 'react';
import { ExternalLink, Github, Calendar, Users, Zap } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Nohesi Link',
      period: 'Dec 2024 — Present',
      description: 'A comprehensive platform for managing game roles on Discord, subscriptions, and user data with real-time capabilities.',
      technologies: ['Node.js', 'PostgreSQL', 'Prisma ORM', 'Redis', 'RabbitMQ', 'Svelte', 'AWS'],
      highlights: [
        'Developed backend APIs and services with optimized performance',
        'Managed AWS infrastructure including EC2, Elastic Cache, and RDS',
        'Implemented RabbitMQ for event-driven communication',
        'Built admin panel in Svelte for efficient management',
        'Contributed to frontend with responsive design'
      ],
      status: 'Active',
      type: 'Full-Stack Development'
    },
    {
      title: 'Gutscheinfuralles',
      description: 'A comprehensive coupon and deals platform that aggregates and curates discounts from multiple brands.',
      technologies: ['Node.js', 'Express.js', 'Sequelize', 'MySQL', 'REST APIs'],
      highlights: [
        'Developed robust backend APIs for managing coupons and brands',
        'Implemented efficient query handling with Sequelize',
        'Optimized data retrieval for fast user experience',
        'Built scalable architecture for handling multiple brands'
      ],
      type: 'Backend Development'
    },
    {
      title: 'Fayvo',
      description: 'FAYVO is a digital platform and social app that allows users to save and keep track of all their favorite things.',
      technologies: ['Node.js', 'Express.js', 'Redis', 'MySQL', 'JWT', 'API Integration'],
      highlights: [
        'Led development of a social app for 100,000+ users',
        'Enhanced performance with Redis caching',
        'Handled 500,000+ API requests daily',
        'Integrated with 20+ APIs for seamless data synchronization',
        'Ensured 99.9% data integrity across the platform'
      ],
      metrics: {
        users: '100,000+',
        requests: '500,000+/day',
        apis: '20+',
        uptime: '99.9%'
      },
      type: 'Social Platform'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of scalable solutions and innovative platforms I've built and led
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-gray-900">
                        {project.title}
                      </h3>
                      {project.status && (
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                          {project.status}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                        {project.type}
                      </span>
                      {project.period && (
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{project.period}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <ExternalLink size={16} />
                      <span className="text-sm font-medium">View Project</span>
                    </button>
                  </div>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Project Metrics */}
                {project.metrics && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-lg font-bold text-blue-600">
                        <Users size={16} />
                        {project.metrics.users}
                      </div>
                      <div className="text-sm text-gray-600">Users</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-lg font-bold text-green-600">
                        <Zap size={16} />
                        {project.metrics.requests}
                      </div>
                      <div className="text-sm text-gray-600">Requests</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-orange-600">{project.metrics.apis}</div>
                      <div className="text-sm text-gray-600">API Integrations</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">{project.metrics.uptime}</div>
                      <div className="text-sm text-gray-600">Uptime</div>
                    </div>
                  </div>
                )}

                {/* Key Highlights */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Highlights</h4>
                  <div className="grid md:grid-cols-2 gap-2">
                    {project.highlights.map((highlight, highlightIndex) => (
                      <div key={highlightIndex} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-gray-600 text-sm leading-relaxed">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Interested in seeing more of my work or discussing a potential collaboration?
          </p>
          <button
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Let's Connect
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;