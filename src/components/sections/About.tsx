import React from 'react';
import AboutMe from './AboutMe';
import Achievements from './Achievements';
import TechStack from './TechStack';

interface AboutProps {
  techStackRef?: React.RefObject<HTMLDivElement | null>;
}

const About: React.FC<AboutProps> = ({ techStackRef }) => {
  return (
    <>
      <AboutMe />
      <Achievements />
      <div ref={techStackRef}>
        <TechStack />
      </div>
    </>
  );
};

export default About;
