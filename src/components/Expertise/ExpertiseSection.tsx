import { expertiseData } from '../../appData'
import SectionHeading from '../SectionHeading/SectionHeading'
import ExpertiseCard from './ExpertiseCard'

const ExpertiseSection = () => {
  return (
    <section id="expertise" className="my-14">
      <SectionHeading
        title="// Core Expertise"
        subtitle="Where I focus as a backend engineer — from system design to production AI features."
      />

      <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-8 md:mt-[3.75rem] md:grid-cols-3">
        {expertiseData.map((item, index) => (
          <ExpertiseCard
            key={index}
            icon={item.icon}
            title={item.title}
            shortDescription={item.shortDescription}
          />
        ))}
      </div>
    </section>
  )
}

export default ExpertiseSection
