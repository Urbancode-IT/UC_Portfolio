import React from 'react';
import './InDemandTools.css';

const toolsRow1 = [
  { name: 'React', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg' },
  { name: 'Python', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg' },
  { name: 'MongoDB', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg' },
  { name: 'Tailwind CSS', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'AWS', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { name: 'GitHub', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg' },
  { name: 'TypeScript', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg' },
  { name: 'Docker', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg' },
  { name: 'Figma', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/figma/figma-original.svg' },
  { name: 'Next.js', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg' },
];

const toolsRow2 = [
  { name: 'Angular', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/angularjs/angularjs-original.svg' },
  { name: 'Node.js', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg' },
  { name: 'PostgreSQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg' },
  { name: 'Azure', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/azure/azure-original.svg' },
  { name: 'Kubernetes', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/kubernetes/kubernetes-plain.svg' },
  { name: 'Java', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg' },
  { name: '.NET', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/dotnetcore/dotnetcore-original.svg' },
  { name: 'Redux', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/redux/redux-original.svg' },
  { name: 'Firebase', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/firebase/firebase-plain.svg' },
  { name: 'MySQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg' },
];

const toolsRow3 = [
  { name: 'JavaScript', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg' },
  { name: 'GraphQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/graphql/graphql-plain.svg' },
  { name: 'Flutter', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/flutter/flutter-original.svg' },
  { name: 'Postman', logo: 'https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg' },
  { name: 'Power BI', logo: 'https://www.vectorlogo.zone/logos/microsoft_powerbi/microsoft_powerbi-icon.svg' },
  { name: 'Jenkins', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/jenkins/jenkins-original.svg' },
  { name: 'Git', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg' },
  { name: 'PyTorch', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/pytorch/pytorch-original.svg' },
  { name: 'Express', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg' },
  { name: 'Spring Boot', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/spring/spring-original.svg' },
];

const InDemandTools = () => {
  return (
    <section className="tools-section" id="tools">
      <div className="tools-container">
        <div className="tools-header">
          <h2 className="section__title">In Demand <span className="text-green">Tools</span></h2>
          <p className="section__subtitle">Master the latest technologies used by industry leaders worldwide</p>
        </div>
        
        <div className="tools-marquee-rows">
          {/* Row 1 */}
          <div className="tools-marquee-container">
            <div className="tools-marquee marquee-left">
              {[...toolsRow1, ...toolsRow1].map((tool, index) => (
                <div key={`row1-${index}`} className="tool-card">
                  <div className="tool-logo-wrapper">
                    <img src={tool.logo} alt={tool.name} title={tool.name} className="tool-logo" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="tools-marquee-container">
            <div className="tools-marquee marquee-right">
              {[...toolsRow2, ...toolsRow2].map((tool, index) => (
                <div key={`row2-${index}`} className="tool-card">
                  <div className="tool-logo-wrapper">
                    <img src={tool.logo} alt={tool.name} title={tool.name} className="tool-logo" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 3 */}
          <div className="tools-marquee-container">
            <div className="tools-marquee marquee-left">
              {[...toolsRow3, ...toolsRow3].map((tool, index) => (
                <div key={`row3-${index}`} className="tool-card">
                  <div className="tool-logo-wrapper">
                    <img src={tool.logo} alt={tool.name} title={tool.name} className="tool-logo" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InDemandTools;
