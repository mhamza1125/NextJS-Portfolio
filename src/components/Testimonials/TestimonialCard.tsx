import { Testimonial } from '@/lib/types'
import { FC } from 'react'

interface TestimonialCardProps {
  testimonial: Testimonial
}

const TestimonialCard: FC<TestimonialCardProps> = ({ testimonial: { name, title, feedback } }) => {
  return (
    <figure className="bg-secondary border-border mx-auto flex max-w-[42rem] flex-col items-center gap-6 rounded-2xl border p-6 text-center md:p-10">
      <blockquote className="text-neutral text-lg leading-9 before:content-['“'] after:content-['”'] md:text-xl">
        {feedback}
      </blockquote>
      <figcaption>
        <p className="text-neutral text-lg font-semibold">{name}</p>
        {title && <p className="text-neutral/60 text-sm">{title}</p>}
      </figcaption>
    </figure>
  )
}

export default TestimonialCard
