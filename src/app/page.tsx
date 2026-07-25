import { skillList } from '@/appData'
import About from '@/components/About/About'
import ContactSection from '@/components/Contact/ContactSection'
import Experience from '@/components/Experience/Experience'
import ExpertiseSection from '@/components/Expertise/ExpertiseSection'
import Hero from '@/components/Hero/Hero'
import ProjectSection from '@/components/Projects/ProjectSection'
import Skills from '@/components/Skills/Skills'
import TestimonialSection from '@/components/Testimonials/TestimonialSection'
import { getAllProjects, getAllTestimonials } from '@/services'

export default async function Home() {
  const projects = await getAllProjects()
  const testimonials = await getAllTestimonials()

  return (
    <main>
      <Hero />
      <Skills skills={skillList} />
      <div className="mx-auto my-8 max-w-[1200px] px-4 md:my-[3.75rem]">
        <About />
        <Experience />
        <ProjectSection projects={projects} />
        <ExpertiseSection />
        <TestimonialSection testimonials={testimonials} />
        <ContactSection />
      </div>
    </main>
  )
}
