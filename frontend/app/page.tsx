import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import TechStack from '@/components/TechStack';
import WorkExperience from '@/components/WorkExperience';
import Contact from '@/components/Contact';
import { fetchProjects, fetchTechnologies, fetchExperience } from '@/lib/server-api';

export default async function Home() {
  // Fetch dynamic content from the Express backend in parallel
  const [projects, technologies, experience] = await Promise.all([
    fetchProjects().catch((): any[] => []),
    fetchTechnologies().catch((): any[] => []),
    fetchExperience().catch((): any[] => []),
  ]);

  return (
    <main className="relative z-0">
      <Hero />
      <About />
      <TechStack technologies={technologies} />
      <WorkExperience experiences={experience} />
      <Services />
      <Projects projects={projects} />
      {/* <Testimonials /> */}
      <Contact />
    </main>
  );
}
