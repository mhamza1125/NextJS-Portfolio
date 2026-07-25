import { Testimonial } from '@/lib/types'
import SectionHeading from '../SectionHeading/SectionHeading'
import TestimonialCard from './TestimonialCard'

interface TestimonialSectionProps {
  testimonials: Testimonial[]
}

const TestimonialSection: React.FC<TestimonialSectionProps> = ({ testimonials }) => {
  if (testimonials.length === 0) return null

  return (
    <section id="testimonials">
      <SectionHeading title="// Testimonials" />

      <div className="my-8 md:my-12">
        {testimonials.map((testimonial, idx) => (
          <TestimonialCard key={idx} testimonial={testimonial} />
        ))}
      </div>
    </section>
  )
}

export default TestimonialSection
