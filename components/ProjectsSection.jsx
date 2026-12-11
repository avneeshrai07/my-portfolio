'use client';

import ProjectClothesline from '@/components/projects/HomePageProject/ProjectClothesline';
import SectionHeader from '@/components/shared/SectionHeader';

const ProjectsSection = () => {
  return (
    <section
      className="bg-hero-gradient w-full"
      style={{ paddingTop: 'clamp(2.5rem, 5vw, 4rem)', paddingBottom: 'clamp(1rem, 2vw, 1.5rem)' }}
    >

      {/* Section header */}
      <div className="section-container mb-10 md:mb-16">
        <SectionHeader title="Recent" accent="Builds" />
      </div>

      {/* Projects as photos clipped to two strings of lights — click one for its case study */}
      <div className="section-container">
        <ProjectClothesline />
      </div>

    </section>
  );
};

export default ProjectsSection;
