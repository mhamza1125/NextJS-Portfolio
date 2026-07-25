import Divider from '../UI/Divider'
import SectionHeading from '../SectionHeading/SectionHeading'

const experience = [
  {
    role: 'Backend Software Engineer',
    company: 'SS2i Services, France (Remote)',
    period: 'Sept 2024 — May 2026',
    summary:
      'Sole remote backend engineer for a French digital agency — 20 projects, 960 tracked hours, 93% completion rate. Architected a real-time logistics platform with SAGE X3 ERP integration and WebSocket-driven scheduling, led a PHP 7.4→8.1 platform migration with zero data loss, and integrated the OpenAI and Anthropic APIs into production backend services. Built a Cypress + Laravel Dusk test suite that cut production bugs by 35%.',
  },
  {
    role: 'Full-Stack Software Engineer',
    company: 'Independent Consulting (Remote)',
    period: '2021 — 2023',
    summary:
      'Delivered 10+ production applications end-to-end for international SaaS, ERP, and eCommerce clients — architecture through deployment. Cut database query times 35–40% through indexing and schema redesign, and built multi-tenant ERP systems with per-client RBAC.',
  },
  {
    role: 'Web Developer',
    company: 'Agile Web-Solutions (Onsite)',
    period: '2020 — 2022',
    summary:
      'Built and maintained production web applications in Agile sprints, with a focus on backend performance and database query optimization.',
  },
]

const Experience = () => {
  return (
    <section id="experience" className="my-14">
      <SectionHeading title="// Experience" />

      <ol className="mt-8 md:mt-[3.75rem]">
        {experience.map((item, index) => (
          <li key={item.company}>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-secondary-content text-lg font-semibold md:text-xl">
                {item.role}
                <span className="text-tertiary-content font-normal"> · {item.company}</span>
              </h3>
              <span className="text-accent text-sm font-medium whitespace-nowrap">
                {item.period}
              </span>
            </div>
            <p className="text-tertiary-content mt-3 text-sm leading-7 md:text-base">
              {item.summary}
            </p>
            {index < experience.length - 1 && <Divider single />}
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Experience
